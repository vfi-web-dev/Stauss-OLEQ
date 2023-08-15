import {
  boolean,
  datetime,
  index,
  int,
  mysqlTable,
  smallint,
  tinyint,
  uniqueIndex,
  varchar,
} from "drizzle-orm/mysql-core";
import { sql } from "drizzle-orm";
import { type InferModel } from "drizzle-orm";

export const users = mysqlTable(
  "users",
  {
    id: varchar("id", { length: 20 }).primaryKey().notNull(),
    createdAt: datetime("created_at")
      .default(sql`CURRENT_TIMESTAMP()`)
      .notNull(),
    email: varchar("email", { length: 255 }).notNull(),
    firstName: varchar("first_name", { length: 50 }),
    lastName: varchar("last_name", { length: 50 }),
    isAdmin: boolean("is_admin").default(false),
    lenderId: varchar("lender_id", { length: 20 }),
  },
  (table) => ({
    emailIdx: uniqueIndex("email_idx").on(table.email),
  }),
);

export type User = InferModel<typeof users>;

export const lenders = mysqlTable(
  "lenders",
  {
    id: varchar("id", { length: 20 }).primaryKey().notNull(),
    createdAt: datetime("created_at")
      .default(sql`CURRENT_TIMESTAMP()`)
      .notNull(),
    name: varchar("name", { length: 255 }).notNull(),
  },
  (table) => ({
    nameIdx: uniqueIndex("name_idx").on(table.name),
  }),
);

export type Lender = InferModel<typeof lenders>;

export const deals = mysqlTable(
  "deals",
  {
    id: varchar("id", { length: 20 }).primaryKey().notNull(),
    createdAt: datetime("created_at")
      .default(sql`CURRENT_TIMESTAMP()`)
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
    callTime: datetime("call_time"),
    lenderContact: varchar("lender_contact", { length: 20 }),
    closed: boolean("closed").default(false).notNull(),
    expectedCustomerIncome: int("expected_customer_income"),
    expectedLenderIncome: int("expected_lender_income"),
    referral: varchar("referral", { length: 1000 }),
  },
  (table) => ({
    searchIdx: index("search_idx").on(
      table.companyName,
      table.lastName,
      table.firstName,
      table.email,
    ),
  }),
);

export type Deal = InferModel<typeof deals>;

export const notes = mysqlTable(
  "notes",
  {
    id: varchar("id", { length: 20 }).primaryKey().notNull(),
    createdAt: datetime("created_at")
      .default(sql`CURRENT_TIMESTAMP()`)
      .notNull(),
    dealId: varchar("deal_id", { length: 20 }).notNull(),
    userId: varchar("user_id", { length: 20 }).notNull(),
    note: varchar("note", { length: 5000 }).notNull(),
  },
  (table) => ({
    dealIdIdx: index("deal_id_idx").on(table.dealId),
    userIdIdx: index("user_id_idx").on(table.userId),
  }),
);

export type Note = InferModel<typeof notes>;

export const taskDefaults = mysqlTable("taskDefaults", {
  id: varchar("id", { length: 20 }).primaryKey().notNull(),
  text: varchar("text", { length: 512 }),
  createdAt: datetime("created_at")
    .default(sql`CURRENT_TIMESTAMP()`)
    .notNull(),
});

export type TaskDefault = InferModel<typeof taskDefaults>;

export const tasks = mysqlTable("tasks", {
  id: varchar("id", { length: 20 }).primaryKey().notNull(),
  dealId: varchar("deal_id", { length: 20 }).notNull(),
  text: varchar("text", { length: 512 }),
  createdAt: datetime("created_at")
    .default(sql`CURRENT_TIMESTAMP()`)
    .notNull(),
  dueDate: datetime("due_date").notNull(),
  complete: boolean("complete").default(false).notNull(),
});

export type DealTask = InferModel<typeof tasks>;

export const incomeRecords = mysqlTable("incomeRecords", {
  id: varchar("id", { length: 20 }).primaryKey().notNull(),
  dealId: varchar("deal_id", { length: 20 }).notNull(),
  createdAt: datetime("created_at")
    .default(sql`CURRENT_TIMESTAMP()`)
    .notNull(),
  amount: int("amount").notNull(),
  fromCustomer: boolean("from_customer").notNull().default(false),
});

export type IncomeRecord = InferModel<typeof incomeRecords>;
