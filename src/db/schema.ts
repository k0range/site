import {
  sqliteTable,
  text,
  integer,
  type AnySQLiteColumn,
} from 'drizzle-orm/sqlite-core';
import { relations } from 'drizzle-orm';
import { createId } from '@paralleldrive/cuid2';

export const comments = sqliteTable('comments', {
  id: text('id')
    .primaryKey()
    .$defaultFn(() => createId()),
  
  status: text('status', { enum: ["pending", "approved", "trash"] })
    .notNull()
    .$default(() => "pending"),

  placeType: text('place_type', { enum: ["post"] }).notNull(),
  placeId: text('place_id').notNull(),

  name: text('name'),
  isOwner: integer('is_owner', { mode: 'boolean' })
    .notNull()
    .$default(() => false),
  visitorId: text('visitor_id'),

  replyTo: text('reply_to').references((): AnySQLiteColumn => comments.id, {
    onDelete: 'cascade',
  }),

  content: text('content').notNull(),

  createdAt: integer('created_at', { mode: 'timestamp_ms' })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const commentsRelations = relations(comments, ({ one, many }) => ({
  parent: one(comments, {
    fields: [comments.replyTo],
    references: [comments.id],
    relationName: 'comment_replies',
  }),
  replies: many(comments, {
    relationName: 'comment_replies',
  }),
}));

