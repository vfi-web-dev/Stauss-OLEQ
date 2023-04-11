import {
  mysqlTable,
  uniqueIndex,
  varchar,
  datetime,
  boolean,
} from "drizzle-orm/mysql-core";
import { sql } from "drizzle-orm/sql";
import { type InferModel } from "drizzle-orm/table";

export const users = mysqlTable(
  "users",
  {
    id: varchar("id", { length: 20 }).primaryKey().notNull(),
    createdAt: datetime("created_at")
      .default(sql`(CURRENT_TIMESTAMP())`)
      .notNull(),
    email: varchar("email", { length: 255 }).notNull(),
    firstName: varchar("first_name", { length: 50 }),
    lastName: varchar("last_name", { length: 50 }),
    isAdmin: boolean("is_admin").default(false),
  },
  (table) => ({
    emailIdx: uniqueIndex("email_idx").on(table.email),
  })
);

export type User = InferModel<typeof users>;
