CREATE TABLE `{prefix}sp_shares` (
	`id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
	`token` VARCHAR(64) NOT NULL,
	`documentId` BIGINT NOT NULL,
	`signer` VARCHAR(160),
	`signedAt` VARCHAR(32),
	`author` BIGINT,
	`createdAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	`updatedAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	`deletedAt` CHAR(24),
	`deletedBy` BIGINT,
	`deletedGroup` VARCHAR(36),
	`_live` TINYINT(1) DEFAULT 1,
	PRIMARY KEY (`id`),
	UNIQUE KEY `token_unique` (`token`, `_live`),
	UNIQUE KEY `documentId_unique` (`documentId`, `_live`),
	KEY `deletedAt_idx` (`deletedAt`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
--> statement-breakpoint
CREATE TABLE `{prefix}sp_records` (
	`id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
	`resource` VARCHAR(64) NOT NULL,
	`sourceId` VARCHAR(64) DEFAULT '' NOT NULL,
	`visibilityState` BIGINT NOT NULL,
	`clientSourceId` VARCHAR(64),
	`invoiceSourceId` VARCHAR(64),
	`creditNoteSourceId` VARCHAR(64),
	`currencyCode` VARCHAR(3),
	`amountMinor` BIGINT DEFAULT 0 NOT NULL,
	`paidMinor` BIGINT DEFAULT 0 NOT NULL,
	`payload` LONGTEXT NOT NULL,
	`author` BIGINT,
	`createdAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	`updatedAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	`deletedAt` CHAR(24),
	`deletedBy` BIGINT,
	`deletedGroup` VARCHAR(36),
	`_live` TINYINT(1) DEFAULT 1,
	PRIMARY KEY (`id`),
	KEY `deletedAt_idx` (`deletedAt`),
	UNIQUE KEY `idx_resource_sourceId` (`resource`, `sourceId`, `_live`),
	KEY `idx_resource_clientSourceId` (`resource`, `clientSourceId`),
	KEY `idx_resource_invoiceSourceId` (`resource`, `invoiceSourceId`),
	KEY `idx_resource_creditNoteSourceId` (`resource`, `creditNoteSourceId`),
	KEY `sourceId_queried` (`sourceId`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
--> statement-breakpoint
CREATE TABLE `{prefix}sp_preferences` (
	`id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
	`section` VARCHAR(40) NOT NULL,
	`payload` LONGTEXT NOT NULL,
	`author` BIGINT,
	`createdAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	`updatedAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	`deletedAt` CHAR(24),
	`deletedBy` BIGINT,
	`deletedGroup` VARCHAR(36),
	`_live` TINYINT(1) DEFAULT 1,
	PRIMARY KEY (`id`),
	UNIQUE KEY `section_unique` (`section`, `_live`),
	KEY `deletedAt_idx` (`deletedAt`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
--> statement-breakpoint
CREATE TABLE `{prefix}sp_documents` (
	`id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
	`attachment` BIGINT NOT NULL,
	`uploaded` VARCHAR(32) NOT NULL,
	`author` BIGINT,
	`createdAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	`updatedAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	`deletedAt` CHAR(24),
	`deletedBy` BIGINT,
	`deletedGroup` VARCHAR(36),
	`_live` TINYINT(1) DEFAULT 1,
	PRIMARY KEY (`id`),
	KEY `deletedAt_idx` (`deletedAt`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS `{prefix}sp__revisions` (
	`id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
	`collection` VARCHAR(64) NOT NULL,
	`pk` VARCHAR(191) NOT NULL,
	`version` BIGINT DEFAULT 1 NOT NULL,
	`op` VARCHAR(16) DEFAULT 'update' NOT NULL,
	`at` CHAR(24) NOT NULL,
	`userId` BIGINT,
	`schemaMigration` VARCHAR(191),
	`row` LONGTEXT NOT NULL,
	`changed` LONGTEXT,
	PRIMARY KEY (`id`),
	UNIQUE KEY `row_version` (`collection`, `pk`, `version`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
