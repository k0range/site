ALTER TABLE `comments` ADD `status` text NOT NULL;--> statement-breakpoint
ALTER TABLE `comments` DROP COLUMN `show_publicly`;