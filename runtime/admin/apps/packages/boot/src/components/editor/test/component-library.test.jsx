import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { createBlock, registerBlockType } from '@wordpress/blocks';
import { store as blockStore } from '@wordpress/block-editor';
import { dispatch, select } from '@wordpress/data';
import { ComponentLibrary } from '../component-library';

jest.mock( '@wordpress/fields', () => ( {} ) );

const card = 'library/card';
const hero = 'library/hero';
const single = 'library/single';
const box = 'library/box';
const edit = dispatch( blockStore );
const blocks = select( blockStore );

beforeAll( () => {
	for ( const [ name, title ] of [ [ card, 'Card' ], [ hero, 'Hero' ], [ single, 'Only once' ], [ box, 'Box' ] ] ) {
		registerBlockType( name, {
			apiVersion: 3, title, category: 'text', edit: () => null, save: () => null,
			attributes: { heading: { type: 'string' }, enabled: { type: 'boolean' } },
			supports: { multiple: name !== single },
			label: ( attrs ) => attrs.heading,
		} );
	}
	window.spContentBlocks = {
		[ card ]: { fields: { enabled: { kind: 'boolean' } }, required: [ 'enabled' ] },
		[ hero ]: { fields: { heading: { kind: 'text' } }, required: [ 'heading' ] },
		[ single ]: { fields: {}, required: [] },
	};
	window.spInline = require( '../../../../../../../../SpacePress/Content/client/inline' );
} );

function open() {
	render( <ComponentLibrary styles={ [] } /> );
	fireEvent.click( screen.getByRole( 'button', { name: 'Component library' } ) );
	return within( screen.getByRole( 'dialog' ) );
}

it( 'previews existing app components first and inserts an independent copy at the selected gap', () => {
	const child = createBlock( box );
	const example = createBlock( hero, { heading: 'Welcome' }, [ child ] );
	const target = createBlock( box );
	const once = createBlock( single );
	edit.resetBlocks( [ target, example, once ] );
	edit.selectBlock( target.clientId );
	const dialog = open();
	expect( dialog.getByRole( 'button', { name: 'Hero Welcome' } ) ).toHaveAttribute( 'aria-pressed', 'true' );
	expect( dialog.queryByText( 'Only once' ) ).toBeNull();
	fireEvent.click( dialog.getByRole( 'button', { name: 'Insert Hero' } ) );
	const [ first, copy, original ] = blocks.getBlocks();
	expect( first.clientId ).toBe( target.clientId );
	expect( original.clientId ).toBe( example.clientId );
	expect( copy.attributes.heading ).toBe( 'Welcome' );
	expect( copy.clientId ).not.toBe( example.clientId );
	expect( copy.innerBlocks[ 0 ].clientId ).not.toBe( child.clientId );
	expect( blocks.getSelectedBlockClientId() ).toBe( copy.clientId );
	expect( screen.queryByRole( 'dialog' ) ).toBeNull();
} );

it( 'respects nested insertion rules while open and creates typed required fields for unused components', () => {
	const child = createBlock( box );
	const group = createBlock( box, {}, [ child ] );
	edit.resetBlocks( [ group ] );
	edit.updateBlockListSettings( group.clientId, { allowedBlocks: [ card ] } );
	edit.selectBlock( child.clientId );
	const dialog = open();
	expect( dialog.queryByText( 'Hero' ) ).toBeNull();
	act( () => { edit.updateBlockListSettings( group.clientId, { templateLock: 'all' } ); } );
	expect( dialog.getByText( 'No components can be inserted here.' ) ).toBeInTheDocument();
	act( () => { edit.updateBlockListSettings( group.clientId, { allowedBlocks: [ card ], templateLock: false } ); } );
	fireEvent.click( dialog.getByRole( 'button', { name: 'Insert Card' } ) );
	expect( blocks.getBlocks( group.clientId )[ 1 ] ).toMatchObject( { name: card, attributes: { enabled: false } } );
} );

it( 'never copies content from a disabled block into a new instance', () => {
	const example = createBlock( hero, { heading: 'Protected' } );
	edit.resetBlocks( [ example ] );
	edit.setBlockEditingMode( example.clientId, 'disabled' );
	const dialog = open();
	expect( dialog.queryByText( 'Protected' ) ).toBeNull();
	fireEvent.change( dialog.getByLabelText( 'Search components' ), { target: { value: 'Hero' } } );
	fireEvent.click( dialog.getByRole( 'button', { name: 'Insert Hero' } ) );
	expect( blocks.getSelectedBlock().attributes.heading ).toBe( '' );
} );
