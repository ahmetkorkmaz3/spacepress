import { store as coreDataNextStore } from '@spacepress-admin/core-data-next';
import loadAssets from '@spacepress-admin/load-assets';
import { useState, useEffect } from '@wordpress/element';
import { resolveSelect } from '@wordpress/data';

let loadAssetsPromise: Promise< void > | undefined;
let hostLoader: (() => Promise<void>) | undefined;

export function configureEditorAssets( load: () => Promise<void> ): void {
	hostLoader = load;
}

export function editorPost( postType?: string, postId?: string ) {
	return postType?.startsWith( 'sp_' ) && postId && /^[1-9]\d*$/.test( postId ) ? Number( postId ) : undefined;
}

export async function loadEditorAssets( post?: number ) {
	const load = async () => {
		if (hostLoader) return hostLoader();
		const editorAssets =
			await resolveSelect( coreDataNextStore ).getEditorAssets( post );
		await loadAssets(
			editorAssets.scripts || {},
			editorAssets.inline_scripts || { before: {}, after: {} },
			editorAssets.styles || {},
			editorAssets.inline_styles || { before: {}, after: {} }
		);
	};

	if ( ! loadAssetsPromise ) {
		loadAssetsPromise = load().catch( ( error ) => {
			loadAssetsPromise = undefined;
			throw error;
		} );
	}

	return loadAssetsPromise;
}

/**
 * This is a React hook that handles loading editor assets from the REST API.
 *
 * @return Editor assets loading state.
 */
export function useEditorAssets( post?: number ) {
	const [ assetsLoaded, setAssetsLoaded ] = useState( false );
	const [ loadError, setLoadError ] = useState< Error >();

	useEffect( () => {
		let active = true;
		loadEditorAssets( post ).then(
			() => { if ( active ) setAssetsLoaded( true ); },
			( error ) => { if ( active ) setLoadError( error ); }
		);
		return () => { active = false; };
	}, [ post ] );

	if ( loadError ) throw loadError;
	return { isReady: assetsLoaded, assetsLoaded };
}
