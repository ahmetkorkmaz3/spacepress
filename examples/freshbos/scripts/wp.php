<?php

declare(strict_types=1);

// Run after spacepress build. The repository harness installs the actual
// generated plugins in a temporary WordPress + SQLite site and blocks mail.
require dirname( __DIR__, 3 ) . '/tests/php/wp.php';
require dirname( __DIR__, 3 ) . '/tests/php/harness.php';

$site = wpSite( 'freshbos', array(
	'wpContent' => dirname( __DIR__ ) . '/sp/dist/wp-content',
	'server'    => true,
) );

function freshbosAction( string $name, array $input, ?string $actor = 'admin', int $expected = 200 ): mixed {
	global $site;
	[$status, $result] = $site->call( 'POST', '/actions/' . $name, (object) $input, $actor );
	check( "$name as " . ( $actor ?? 'guest' ) . " returns $expected", $status === $expected, $result );
	return $result;
}

function freshbosSave( string $resource, array $row, string $sourceId = '', int $visibilityState = 0, int $expected = 200 ): array {
	$payload = json_encode( $row, JSON_THROW_ON_ERROR );
	return freshbosAction( 'saveRecord', compact( 'resource', 'sourceId', 'visibilityState', 'payload' ), 'admin', $expected );
}

function freshbosRead( string $resource ): array {
	$records = freshbosAction( 'listRecords', array( 'resource' => $resource, 'offset' => 0 ) );
	return array_map( static fn ( $r ) => json_decode( $r['payload'], true, 512, JSON_THROW_ON_ERROR ), $records );
}

$input = array( 'resource' => 'invoices', 'offset' => 0 );
freshbosAction( 'listRecords', $input, null, 401 );
freshbosAction( 'listRecords', $input, 'editor', 403 );
freshbosAction( 'reportRecords', array( 'offset' => 0 ), 'subscriber', 403 );
freshbosAction( 'saveRecord', array( 'resource' => 'clients', 'sourceId' => '', 'payload' => '{}', 'visibilityState' => 0 ), 'editor', 403 );
freshbosAction( 'saveRecord', array( 'resource' => 'clients', 'sourceId' => '', 'payload' => '[]', 'visibilityState' => 0 ), 'admin', 400 );
eq( 'No direct CRUD API', $site->call( 'GET', '/records', null, 'admin' )[0], 405 );

freshbosAction( 'recentInvoices', array(), 'editor', 403 );
freshbosAction( 'bookCounts', array(), null, 401 );
freshbosAction( 'recentActivity', array(), 'editor', 403 );
freshbosAction( 'uploads', array( 'offset' => 0 ), 'subscriber', 403 );
$tmp = tempnam( sys_get_temp_dir(), 'receipt' );
file_put_contents( $tmp, base64_decode( 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=' ) );
[$status, $receipt] = $site->call(
	'POST', '/files/receipts', null, 'admin', array(),
	array( 'file' => array( 'name' => 'receipt.png', 'tmp_name' => $tmp, 'error' => UPLOAD_ERR_OK ) )
);
check( 'Receipt upload to private storage', $status === 201, $status );
freshbosAction( 'registerUpload', array( 'attachment' => $receipt['id'] ) );
$uploaded = freshbosAction( 'uploads', array( 'offset' => 0 ) );
eq( 'The catalog includes the signed receipt', $uploaded[0]['file']['filename'], 'receipt.png' );
eq( 'Guest cannot request the private receipt', $site->call( 'GET', '/files/receipts/' . $receipt['id'] )[0], 401 );

$client = freshbosSave( 'clients', array( 'organization' => 'München Studio', 'email' => 'private@example.test' ) );
$time   = freshbosSave( 'timeEntries', array( 'duration' => 3600 ) );
$doc    = array(
	'clientSourceId' => $client['sourceId'],
	'currencyCode'   => 'USD',
	'amount'         => '100.50',
	'status'         => 'draft',
	'rawJson'        => array( 'internalNotes' => 'private note' ),
	'lines'          => array( array(
		'name'              => 'Design',
		'quantity'          => '1',
		'unitCostAmount'    => '100.50',
		'modernTimeEntries' => array( $time['sourceId'] ),
	) ),
);
$invoice = freshbosSave( 'invoices', $doc );
eq( 'Time is linked to its invoice', freshbosRead( 'timeEntries' )[0]['invoiceSourceId'], $invoice['sourceId'] );
freshbosSave( 'invoices', $doc, expected: 409 );
eq( 'Duplicate billing rolls back the second invoice', count( freshbosRead( 'invoices' ) ), 1 );
$payment = array(
	'invoiceSourceId' => $invoice['sourceId'],
	'currencyCode'    => 'USD',
	'amount'          => '25.05',
	'date'            => '2026-03-01',
);
freshbosSave( 'payments', array( 'amount' => '0' ) + $payment, expected: 400 );
freshbosSave( 'payments', array( 'currencyCode' => 'EUR' ) + $payment, expected: 409 );
$first = freshbosSave( 'payments', $payment );
$after = freshbosRead( 'invoices' )[0];
eq( 'Partial payment subtracts exact cents', $after['outstanding'], '75.45' );
eq( 'Admin screen uses the outstanding balance', freshbosAction( 'recentInvoices', array() )['rows'][0]['outstanding'], '75.45 USD' );
eq( 'Dashboard counts only active records', freshbosAction( 'bookCounts', array() ), array( 'clients' => 1, 'invoices' => 1, 'expenses' => 0 ) );
eq( 'Original snapshot survives a payment', $after['rawJson']['internalNotes'], 'private note' );
eq( 'Partial payment updates the snapshot', $after['rawJson']['payment_status'], 'partial' );
freshbosSave( 'invoices', $after, $invoice['sourceId'], 1, 409 );
$credit  = freshbosSave( 'creditNotes', array( 'currencyCode' => 'USD', 'amount' => '10.00' ) );
$applied = array( 'creditNoteSourceId' => $credit['sourceId'] ) + $payment;
freshbosSave( 'payments', $applied, expected: 409 );
eq( 'Insufficient credit rolls back the invoice change', freshbosRead( 'invoices' )[0]['outstanding'], '75.45' );
freshbosSave( 'payments', array( 'amount' => '9.99' ) + $applied );
eq( 'Credit note balance reflects allocation', freshbosRead( 'creditNotes' )[0]['remainingAmount'], '0.01' );
freshbosSave( 'payments', array( 'amount' => '65.46' ) + $payment );
eq( 'Final payment settles the invoice', freshbosRead( 'invoices' )[0]['paymentStatus'], 'paid' );
freshbosSave( 'payments', $payment, $first['sourceId'], 2 );
eq( 'Archived payments still count', freshbosRead( 'invoices' )[0]['outstanding'], '0.00' );
freshbosSave( 'payments', $payment, $first['sourceId'], 1 );
eq( 'Soft deletion reverses the payment', freshbosRead( 'invoices' )[0]['outstanding'], '25.05' );
freshbosSave( 'payments', array( 'amount' => '25.00' ) + $payment, $first['sourceId'] );
eq( 'Restoring a changed payment uses its new value', freshbosRead( 'invoices' )[0]['outstanding'], '0.05' );

$journal = array(
	'currencyCode'    => 'USD',
	'userEnteredDate' => '2026-02-01',
	'lines'           => array(
		array( 'accountSourceId' => 'default-1000', 'debit' => 125 ),
		array( 'accountSourceId' => 'default-4000', 'credit' => 125 ),
	),
);
freshbosSave( 'manualJournalEntries', $journal );
eq( 'Journal credits use the validated lines', freshbosRead( 'manualJournalEntries' )[0]['totalCredit'], '125.00' );
$journal['lines'][0]['debit'] = 124.99;
freshbosSave( 'manualJournalEntries', $journal, expected: 400 );
$log = freshbosSave( 'auditLogs', array( 'title' => 'Invoice edited' ) );
freshbosSave( 'auditLogs', array( 'title' => 'Replacement' ), $log['sourceId'], 1, 409 );
eq( 'Audit events survive attempted changes', freshbosRead( 'auditLogs' )[0]['title'], 'Invoice edited' );

$estimate = freshbosSave( 'estimates', array( 'status' => 'sent' ) + $doc );
$share    = array( 'resource' => 'estimates', 'sourceId' => $estimate['sourceId'] );
freshbosAction( 'shareDocument', $share, null, 401 );
$link   = freshbosAction( 'shareDocument', $share );
$portal = array( 'token' => basename( $link['url'] ) );
$view   = freshbosAction( 'readDocument', $portal, null );
$data   = json_decode( $view, true, 512, JSON_THROW_ON_ERROR );
eq( 'Portal shows only the intended client', $data['client']['organization'], 'München Studio' );
eq( 'Portal shows the line item', $data['lines'][0]['name'], 'Design' );
check( 'Portal omits internal notes and private contact data', ! str_contains( $view, 'private' ) );
$accept = array( 'signer' => 'Max' ) + $portal;
freshbosAction( 'acceptEstimate', $accept, null );
freshbosAction( 'acceptEstimate', $accept, null, 409 );
eq( 'Signature is logged', freshbosAction( 'recentActivity', array() )[0]['event'], 'Estimate accepted' );
freshbosSave( 'estimates', $doc, $estimate['sourceId'], 0, 409 );
eq( 'Public acceptance updates the owner copy', freshbosRead( 'estimates' )[0]['status'], 'accepted' );
freshbosSave( 'estimates', freshbosRead( 'estimates' )[0], $estimate['sourceId'], 2 );
freshbosAction( 'readDocument', $portal, null, 404 );

$draft = freshbosSave( 'estimates', $doc );
$share['sourceId'] = $draft['sourceId'];
$link = freshbosAction( 'shareDocument', $share );
$portal = array( 'token' => basename( $link['url'] ) );
freshbosAction( 'acceptEstimate', array( 'signer' => 'Max' ) + $portal, null, 409 );
$email = freshbosAction( 'emailDocument', $share + array( 'to' => 'recipient@example.test', 'subject' => 'Review estimate', 'message' => 'For review' ) );
eq( 'WordPress acknowledges queueing only', $email['status'], 'queued' );
freshbosAction( 'acceptEstimate', array( 'signer' => 'Max' ) + $portal, null );
$another = freshbosSave( 'estimates', $doc );
$share['sourceId'] = $another['sourceId'];
$link = freshbosAction( 'shareDocument', $share );
$new_client = freshbosSave( 'clients', array( 'organization' => 'New studio' ) );
freshbosSave( 'estimates', array( 'clientSourceId' => $new_client['sourceId'] ) + $doc, $another['sourceId'] );
freshbosAction( 'readDocument', array( 'token' => basename( $link['url'] ) ), null, 404 );

// The same percentage discount, tax and rounding as the React form.
$taxed = array(
	'currencyCode'  => 'CAD',
	'discountValue' => 10,
	'amount'        => '113.40',
	'status'        => 'sent',
	'lines'         => array(
		array( 'qty' => 2, 'unitCost' => 50, 'taxRate1' => 5, 'taxAmount1' => '4.50' ),
		array( 'qty' => 1, 'unitCost' => 20, 'taxRate1' => 5, 'taxAmount1' => '0.90' ),
	),
);
freshbosSave( 'estimates', array( 'amount' => '113.39' ) + $taxed, expected: 400 );
$quote = freshbosSave( 'estimates', $taxed );
freshbosSave( 'invoices', array( 'estimateSourceId' => $quote['sourceId'] ) + $taxed );
freshbosSave( 'invoices', array( 'estimateSourceId' => $quote['sourceId'] ) + $taxed, expected: 409 );
eq( 'Converted estimates are closed to acceptance', freshbosRead( 'estimates' )[0]['uiStatus'], 'invoiced' );
eq( 'Discount and tax are validated in cents', freshbosRead( 'invoices' )[0]['outstanding'], '113.40' );

finish( 'Freshbos on WordPress' );
