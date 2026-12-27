import { getTableColumns, sql } from 'drizzle-orm';
import {
  boolean,
  index,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from 'drizzle-orm/pg-core';

export const USERS_EMAIL_UNIQUE_INDEX = 'users_email_unique';

export const users = pgTable(
  'users',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    name: text('name').notNull(),
    email: text('email').notNull(),
    passwordHash: text('password_hash').notNull(),
    isBlocked: boolean('is_blocked').default(false).notNull(),
    emailVerifiedAt: timestamp('email_verified_at', { withTimezone: true }),
    lastLoginAt: timestamp('last_login_at', { withTimezone: true }),
    createdAt: timestamp('created_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    uniqueIndex(USERS_EMAIL_UNIQUE_INDEX).on(sql`lower(${table.email})`),
    index('users_last_login_at_idx').on(table.lastLoginAt),
  ],
);

const { passwordHash: _, ...publicUserColumns } = getTableColumns(users);

export { publicUserColumns };

export type User = typeof users.$inferSelect;

export type PublicUser = Omit<User, 'passwordHash'>;
