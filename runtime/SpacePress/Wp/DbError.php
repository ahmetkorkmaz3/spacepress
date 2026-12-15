<?php

declare(strict_types=1);

namespace SpacePress\Wp;

/** A MySQL error from a statement SpacePress ran on the WordPress connection (errno = server error code). */
final class DbError extends \RuntimeException {

	/** MySQL lock wait timeout or deadlock. Retry only after rolling back the transaction. */
	public function is_lock_conflict(): bool {
		return in_array( $this->getCode(), array( 1205, 1213 ), true );
	}
}
