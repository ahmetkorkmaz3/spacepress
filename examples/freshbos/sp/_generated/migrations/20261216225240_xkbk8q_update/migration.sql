CREATE TABLE `{prefix}sp_activity` (
	`id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
	`event` VARCHAR(48) NOT NULL,
	`entity` VARCHAR(128) NOT NULL,
	`actor` LONGTEXT NOT NULL,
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
ALTER TABLE `{prefix}sp_records` ADD INDEX `visibilityState_queried` (`visibilityState`), ALGORITHM=INPLACE, LOCK=NONE;
