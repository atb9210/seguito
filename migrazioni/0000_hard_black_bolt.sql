CREATE TABLE `account` (
	`id` text PRIMARY KEY NOT NULL,
	`account_id` text NOT NULL,
	`provider_id` text NOT NULL,
	`user_id` text NOT NULL,
	`access_token` text,
	`refresh_token` text,
	`id_token` text,
	`access_token_expires_at` integer,
	`refresh_token_expires_at` integer,
	`scope` text,
	`password` text,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE TABLE `rate_limit` (
	`id` text PRIMARY KEY NOT NULL,
	`key` text NOT NULL,
	`count` integer NOT NULL,
	`last_request` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `rate_limit_key_unique` ON `rate_limit` (`key`);--> statement-breakpoint
CREATE TABLE `session` (
	`id` text PRIMARY KEY NOT NULL,
	`token` text NOT NULL,
	`user_id` text NOT NULL,
	`expires_at` integer NOT NULL,
	`ip_address` text,
	`user_agent` text,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `session_token_unique` ON `session` (`token`);--> statement-breakpoint
CREATE TABLE `two_factor` (
	`id` text PRIMARY KEY NOT NULL,
	`secret` text NOT NULL,
	`backup_codes` text NOT NULL,
	`user_id` text NOT NULL,
	`verified` integer DEFAULT true,
	`failed_verification_count` integer DEFAULT 0,
	`locked_until` integer,
	FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE TABLE `user` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`email` text NOT NULL,
	`email_verified` integer DEFAULT false NOT NULL,
	`image` text,
	`two_factor_enabled` integer DEFAULT false,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `user_email_unique` ON `user` (`email`);--> statement-breakpoint
CREATE TABLE `verification` (
	`id` text PRIMARY KEY NOT NULL,
	`identifier` text NOT NULL,
	`value` text NOT NULL,
	`expires_at` integer NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `contatto` (
	`id` text PRIMARY KEY NOT NULL,
	`telefono` text NOT NULL,
	`nome` text,
	`fase` text DEFAULT 'nuovo' NOT NULL,
	`valore_cent` integer,
	`non_letti` integer DEFAULT 0 NOT NULL,
	`ultimo_messaggio_il` integer,
	`ultimo_ricevuto_il` integer,
	`creato_il` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `contatto_telefono_unique` ON `contatto` (`telefono`);--> statement-breakpoint
CREATE INDEX `contatto_fase_idx` ON `contatto` (`fase`);--> statement-breakpoint
CREATE INDEX `contatto_ultimo_messaggio_idx` ON `contatto` (`ultimo_messaggio_il`);--> statement-breakpoint
CREATE TABLE `messaggio` (
	`id` text PRIMARY KEY NOT NULL,
	`contatto_id` text NOT NULL,
	`whatsapp_id` text,
	`tipo` text NOT NULL,
	`testo` text DEFAULT '' NOT NULL,
	`allegato` text,
	`stato` text,
	`creato_il` integer NOT NULL,
	FOREIGN KEY (`contatto_id`) REFERENCES `contatto`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `messaggio_whatsapp_id_unique` ON `messaggio` (`whatsapp_id`);--> statement-breakpoint
CREATE INDEX `messaggio_contatto_data_idx` ON `messaggio` (`contatto_id`,`creato_il`);