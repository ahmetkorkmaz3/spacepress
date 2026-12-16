<?php

declare(strict_types=1);

namespace SpacePress\Render;

use SpacePress\Wp\CompositeStore;
use SpacePress\Wp\DbError;
use SpacePress\Wp\LockBusy;
use SpacePress\Wp\Plugin;
use SpacePress\Wp\WpFiles;

/**
 * A private, bounded cache. The URL determines the slot so a purge reaches every build.
 * The full key, including the build and host, must match before a slot can be reused.
 * Collisions only evict a file. Nothing under this directory is served by the web server.
 */
final class ImageCache {

	public static function register(): void {
		add_action( 'sp_purge_urls', array( self::class, 'purge' ), 0 );
	}

	private static function directory(): ?string {
		$root = apply_filters( 'sp_image_cache_dir', defined( 'SP_IMAGE_CACHE_DIR' ) ? SP_IMAGE_CACHE_DIR : '' );
		if ( '' === $root ) {
			$private = WpFiles::private_root();
			if ( null === $private ) {
				return null;
			}
			$root = $private . '/images';
		}
		if ( ! is_string( $root ) || wp_is_stream( $root ) || ! path_is_absolute( $root ) || '' === trim( $root, '/\\' ) ) {
			return null;
		}
		return rtrim( $root, '/\\' ) . '/site-' . get_current_blog_id();
	}

	/** One byte selects a slot, so an arbitrary catch-all cannot fill the disk with PNGs. */
	private static function slot( string $dir, string $url ): string {
		return $dir . '/' . substr( hash( 'sha256', $url ), 0, 2 ) . '.card';
	}

	/**
	 * Every purge advances the generation observed by unfinished renders, even on a first
	 * render whose read set isn't yet known. Already published images are evicted selectively.
	 *
	 * @param list<string> $paths root-relative paths, or the whole-host marker
	 */
	public static function purge( array $paths ): void {
		$dir = self::directory();
		if ( null === $dir || ! is_dir( $dir ) ) {
			return;
		}
		$all    = in_array( '/*', $paths, true );
		$base   = rtrim( (string) wp_parse_url( home_url( '/' ), PHP_URL_PATH ), '/' );
		$images = array();
		foreach ( $paths as $path ) {
			if ( $all || ! str_starts_with( $path, $base . '/' ) || str_contains( $path, '?' ) ) {
				continue;
			}
			// A direct WordPress edit can announce just the source page.
			$image            = Images::managed( $path ) ? $path : $base . Images::path( substr( $path, strlen( $base ) ) );
			$images[ $image ] = true;
		}
		self::exclusive(
			$dir,
			static function ( $lock ) use ( $dir, $images, $all ): bool {
				fwrite( $lock, bin2hex( random_bytes( 16 ) ) );
				if ( $all ) {
					foreach ( new \DirectoryIterator( $dir ) as $entry ) {
						if ( preg_match( '/^[a-f0-9]{2}\.card$/D', $entry->getFilename() ) ) {
							self::discard( $entry->getPathname() );
						}
					}
				} else {
					foreach ( $images as $image => $_ ) {
						$file = self::slot( $dir, $image );
						if ( self::owner( $file ) === $image ) {
							self::discard( $file );
						}
					}
				}
				return true;
			}
		);
	}

	private static function discard( string $file ): bool {
		// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- A concurrent purge may already have removed this slot.
		return @unlink( $file ) || ! file_exists( $file );
	}

	/** Serialize only the final rename and invalidation. Never hold this lock while calling app code. */
	private static function exclusive( string $dir, callable $work ): bool {
		// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- A read-only filesystem disables persistence.
		$lock = @fopen( $dir . '/generation', 'c+b' );
		if ( false === $lock ) {
			return false;
		}
		try {
			return flock( $lock, LOCK_EX ) && $work( $lock );
		} finally {
			fclose( $lock );
		}
	}

	/** Each file stores the exact URL on its first line, then a SHA-256 key, Unix expiry and PNG. */
	private static function owner( string $file ): ?string {
		// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- A missing slot has no owner.
		$handle = @fopen( $file, 'rb' );
		if ( false === $handle ) {
			return null;
		}
		$line = fgets( $handle, 2048 );
		fclose( $handle );
		return false === $line ? null : rtrim( $line, "\n" );
	}

	private static function read( string $file, string $prefix ): ?string {
		$offset = strlen( $prefix );
		// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- Missing or concurrently invalidated slots are ordinary misses.
		$data = @file_get_contents( $file, false, null, 0, $offset + 5 + ImageRenderer::OUTPUT_LIMIT );
		if ( false === $data || strlen( $data ) <= $offset + 4 || ! str_starts_with( $data, $prefix ) || unpack( 'N', $data, $offset )[1] <= time() ) {
			return null;
		}
		return substr( $data, $offset + 4 );
	}

	/** Retire the previous file before replacing its read set, including on a slot collision. */
	private static function record( string $file, string $image, array $reads, array $also ): bool {
		$old = self::owner( $file );
		if ( null !== $old && ! self::discard( $file ) ) {
			return false;
		}
		try {
			if ( null !== $old && $old !== $image && Images::managed( $old ) && self::slot( dirname( $file ), $old ) === $file ) {
				Cache::record( $old, array() );
			}
			return Cache::record( $image, $reads, $also );
		} catch ( DbError ) {
			return false;
		}
	}

	/** @param callable(): ?string $generate */
	public static function remember( string $image, string $key, int $ttl, callable $generate ): ?string {
		$dir   = self::directory();
		$store = Plugin::instance()?->app()->store;
		if ( $ttl <= 0 || ! $store instanceof CompositeStore || null === $dir || false === has_action( 'sp_purge_urls', array( self::class, 'purge' ) )
			|| strlen( $image ) > 2046 || ! Cache::shareable( $image, array() ) || ! wp_mkdir_p( $dir ) || ! is_writable( $dir ) ) {
			return $generate();
		}
		$file   = self::slot( $dir, $image );
		$prefix = $image . "\n" . $key;
		$hit    = self::read( $file, $prefix );
		if ( null !== $hit ) {
			return $hit;
		}
		try {
			return $store->db->locked(
				'sp:image:' . substr( hash( 'sha256', $file ), 0, 40 ),
				10,
				static function () use ( $image, $dir, $file, $prefix, $ttl, $generate ): ?string {
					$hit = self::read( $file, $prefix );
					if ( null !== $hit ) {
						return $hit;
					}
					// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- The generation file is empty until the first purge.
					$before = (string) @file_get_contents( $dir . '/generation' );
					$bytes  = Reads::during( $generate, $reads, $also );
					if ( null === $bytes || ! self::record( $file, $image, $reads, $also ) ) {
						return $bytes;
					}
					$tmp  = $file . '.tmp';
					$data = $prefix . pack( 'N', time() + $ttl ) . $bytes;
					try {
						// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- An unavailable cache leaves the live response usable.
						if ( strlen( $data ) !== @file_put_contents( $tmp, $data ) ) {
							return $bytes;
						}
						$stale = self::exclusive(
							$dir,
							static function ( $lock ) use ( $before, $file, $tmp ): bool {
								if ( stream_get_contents( $lock ) !== $before ) {
									return true;
								}
								// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- A failed publish only disables reuse.
								@rename( $tmp, $file );
								return false;
							}
						);
						return $stale ? null : $bytes;
					} finally {
						self::discard( $tmp );
					}
				}
			);
		} catch ( LockBusy ) {
			return null;
		}
	}
}
