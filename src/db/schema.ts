import {
  mysqlTable,
  uniqueIndex,
  varchar,
  datetime,
  boolean,
  smallint,
  int,
  tinyint,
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

export const lenders = mysqlTable(
  "lenders",
  {
    id: varchar("id", { length: 20 }).primaryKey().notNull(),
    createdAt: datetime("created_at")
      .default(sql`(CURRENT_TIMESTAMP())`)
      .notNull(),
    name: varchar("name", { length: 255 }).notNull(),
  },
  (table) => ({
    nameIdx: uniqueIndex("name_idx").on(table.name),
  })
);

export type Lender = InferModel<typeof lenders>;

export const lenderUsers = mysqlTable(
  "lender_users",
  {
    id: varchar("id", { length: 20 }).primaryKey().notNull(),
    createdAt: datetime("created_at")
      .default(sql`(CURRENT_TIMESTAMP())`)
      .notNull(),
    lenderId: varchar("lender_id", { length: 20 }).notNull(),
    userId: varchar("user_id", { length: 20 }).notNull(),
  },
  (table) => ({
    lenderIdUserIdIdx: uniqueIndex("lender_id_user_id_idx").on(
      table.lenderId,
      table.userId
    ),
  })
);

export type LenderUser = InferModel<typeof lenderUsers>;

export const deals = mysqlTable(
  "deals",
  {
    id: varchar("id", { length: 20 }).primaryKey().notNull(),
    createdAt: datetime("created_at")
      .default(sql`(CURRENT_TIMESTAMP())`)
      .notNull(),
    financeType: varchar("finance_type", { length: 255 }).notNull(),
    companyName: varchar("company_name", { length: 255 }).notNull(),
    firstName: varchar("first_name", { length: 50 }).notNull(),
    lastName: varchar("last_name", { length: 50 }).notNull(),
    email: varchar("email", { length: 100 }).notNull(),
    prevYearRevenue: int("prev_year_revenue").notNull(),
    askAmount: int("ask_amount").notNull(),
    useOfFunds: varchar("use_of_funds", { length: 1000 }).notNull(),
    termLength: smallint("term_length").notNull(),
    timelineMonths: tinyint("timeline_months").notNull(),
    financialStatements: varchar("financial_statements", {
      length: 255,
    }).notNull(),
    amountRaised: int("amount_raised"),
    ownerInvested: int("owner_invested"),
    currentCash: int("current_cash"),
    callTime: datetime("call_time").notNull(),
    lenderContact: varchar("lender_contact", { length: 20 }),
  },
  (table) => ({
    emailIdx: uniqueIndex("email_idx").on(table.email),
    askAmountIdx: uniqueIndex("ask_amount_idx").on(table.askAmount),
  })
);
