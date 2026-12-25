CREATE TABLE `comments` (
	`id` text PRIMARY KEY NOT NULL,
	`show_publicly` integer NOT NULL,
	`place_type` text NOT NULL,
	`place_id` text NOT NULL,
	`name` text,
	`is_owner` integer NOT NULL,
	`visitor_id` text,
	`reply_to` text,
	`content` text NOT NULL,
	`created_at` integer NOT NULL,
	FOREIGN KEY (`reply_to`) REFERENCES `comments`(`id`) ON UPDATE no action ON DELETE cascade
);
