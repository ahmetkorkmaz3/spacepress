import type { Block } from '@wordpress/blocks';
import type { Post } from '@wordpress/core-data';

export type PostWithContent = Post & {
	blocks?: Block[];
};
