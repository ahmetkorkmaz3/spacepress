import type { Attachment, Updatable } from '@wordpress/core-data';

type MediaKind = 'image' | 'video' | 'audio' | 'application';

export interface MediaType {
	type: MediaKind;
	label: string;
	icon: JSX.Element;
}

export type MediaItem = Attachment< 'edit' >;
export type MediaItemUpdatable = Updatable< Attachment >;
