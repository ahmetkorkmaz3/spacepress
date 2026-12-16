import { lazy, useRef, type ComponentProps } from 'react';
import { unlock } from '@spacepress-admin/admin-toolkit';
import { Disabled } from '@wordpress/components';
import {
	privateApis as blockEditorPrivateApis,
	BlockContextProvider,
	BlockList,
	__unstableIframe as Iframe,
	__unstableEditorStyles as EditorStyles,
} from '@wordpress/block-editor';
import '../media-modal';

const { ExperimentalBlockEditorProvider } = unlock( blockEditorPrivateApis );

/**
 * REFACTOR: Transition to using WordPress Editor component instead of custom block editor setup
 *
 * Current approach: This component creates a custom block editor instance using
 * ExperimentalBlockEditorProvider + BlockList + Iframe, which duplicates patterns
 * from the main Editor component.
 *
 * Ideal approach: Use the `Editor` component from `@wordpress/editor` package.
 *
 * This custom approach is justified for now to support context-driven blocks and
 * virtual previews, but should be revisited.
 * @param object
 * @param object.template
 * @param object.postType
 * @param object.postId
 * @param object.settings
 */
function EditorPreview( {
	settings,
	template,
	postType,
	postId,
}: {
	template?: Record< string, unknown >[];
	postType: string | undefined;
	postId: string | undefined;
	settings: ComponentProps< typeof EditorStyles >;
} ) {
	const iframeRef = useRef< HTMLIFrameElement >( null );

	return (
		<div className="spacepress-admin-site-editor">
			<BlockContextProvider value={ { postId, postType } }>
				<ExperimentalBlockEditorProvider
					value={ template }
					settings={ settings }
				>
					<Iframe
						onLoad={ () => {
							if ( iframeRef.current ) {
								iframeRef.current.style.height = '100%';
								iframeRef.current.style.width = '100%';
							}
						} }
						ref={ iframeRef }
					>
						<Disabled>
							<EditorStyles styles={ settings.styles } />
							<BlockList renderAppender={ false } />
						</Disabled>
					</Iframe>
				</ExperimentalBlockEditorProvider>
			</BlockContextProvider>
		</div>
	);
}

const LazyEditorPreview = lazy( async () => {
	const { withEditor, withStylesId } = await import(
		'@spacepress-admin/lazy-editor'
	);
	return { default: withStylesId( withEditor( EditorPreview ) ) };
} );

export default LazyEditorPreview;
