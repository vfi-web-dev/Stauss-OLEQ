import { z } from "zod";
import { adminProcedure, createTRPCRouter } from "@/server/api/trpc";
import {
  deals,
  DealTask,
  incomeRecords,
  lenders,
  notes,
  taskDefaults,
  tasks,
  users,
} from "@/db/schema";
import { TRPCError } from "@trpc/server";
import { eq, like, or } from "drizzle-orm";
import { createId } from "@/utils/nanoId";
import dt from "date-and-time";

export const adminDealsRouter = createTRPCRouter({
  search: adminProcedure
    .input(
      z.object({
        query: z.string(),
      }),
    )
    .query(async ({ ctx, input }) => {
      const dealsDb = await ctx.db
        .select({
          id: deals.id,
          createdAt: deals.createdAt,
          financeType: deals.financeType,
          companyName: deals.companyName,
          firstName: deals.firstName,
          lastName: deals.lastName,
          email: deals.email,
          prevYearRevenue: deals.prevYearRevenue,
          askAmount: deals.askAmount,
          useOfFunds: deals.useOfFunds,
          termLength: deals.termLength,
          timelineMonths: deals.timelineMonths,
          financialStatements: deals.financialStatements,
          amountRaised: deals.amountRaised,
          ownerInvested: deals.ownerInvested,
          currentCash: deals.currentCash,
          callTime: deals.callTime,
          lenderContact: deals.lenderContact,
          closed: deals.closed,
          expectedCustomerIncome: deals.expectedCustomerIncome,
          expectedLenderIncome: deals.expectedLenderIncome,
          referral: deals.referral,
          lenderFirstName: users.firstName,
          lenderLastName: users.lastName,
          lenderCompany: lenders.name,
          taskId: tasks.id,
          dueDate: tasks.dueDate,
          income: incomeRecords.amount,
          incomeId: incomeRecords.id,
        })
        .from(deals)
        .leftJoin(users, eq(users.id, deals.lenderContact))
        .leftJoin(lenders, eq(users.lenderId, lenders.id))
        .leftJoin(tasks, eq(tasks.dealId, deals.id))
        .leftJoin(incomeRecords, eq(incomeRecords.dealId, deals.id))
        .orderBy(tasks.dueDate)
        .where(
          or(
            like(deals.firstName, `%${input.query}%`),
            like(deals.companyName, `%${input.query}%`),
            like(deals.lastName, `%${input.query}%`),
            like(deals.email, `%${input.query}%`),
          ),
        );

      type SingleDeal = (typeof dealsDb)[number];

      const uniqueDeals: SingleDeal[] = [];

      for (const d of dealsDb) {
        const included = uniqueDeals.find((incD) => d.id === incD.id);

        if (included) {
          continue;
        }

        uniqueDeals.push(d);
      }

      const uniqueIncomeRecords: SingleDeal[] = [];

      for (const d of dealsDb) {
        const included = uniqueIncomeRecords.find(
          (incD) => d.incomeId === incD.incomeId,
        );

        if (included || !d.incomeId) {
          continue;
        } else {
          uniqueIncomeRecords.push(d);
        }
      }

      const withIncome = uniqueDeals.map((d) => {
        const totalIncome = uniqueIncomeRecords.reduce((acc, inc) => {
          if (inc.id === d.id && inc?.income) {
            return acc + inc.income;
          } else {
            return acc;
          }
        }, 0);

        return {
          ...d,
          income: totalIncome,
        };
      });

      withIncome.sort((a, b) => {
        if (a.closed === b.closed) {
          if (a.dueDate && b.dueDate) {
            return a.dueDate.getTime() - b.dueDate.getTime();
          } else {
            return -1;
          }
        }
        return a.closed ? 1 : -1;
      });

      return withIncome;
    }),
  delete: adminProcedure
    .input(
      z.object({
        dealId: z.string(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      await ctx.db.delete(deals).where(eq(deals.id, input.dealId));
      await ctx.db.delete(tasks).where(eq(tasks.dealId, input.dealId));
      return true;
    }),
  update: adminProcedure
    .input(
      z.object({
        dealId: z.string(),
        financeType: z.string().max(255).optional(),
        companyName: z.string().max(255).optional(),
        firstName: z.string().max(50).optional(),
        lastName: z.string().max(50).optional(),
        email: z.string().email().max(255).optional(),
        prevYearRevenue: z.number().int().optional(),
        askAmount: z.number().int().optional(),
        useOfFunds: z.string().max(1000).optional(),
        termLength: z.number().int().optional(),
        timelineMonths: z.number().int().optional(),
        financialStatements: z.string().max(255).optional(),
        amountRaised: z.number().int().optional(),
        ownerInvested: z.number().int().optional(),
        currentCash: z.number().int().optional(),
        callTime: z.date().optional(),
        lenderContact: z.string().max(20).optional(),
        closed: z.boolean().optional(),
        expectedCustomerIncome: z.number().int().optional(),
        expectedLenderIncome: z.number().int().optional(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const { dealId, ...rest } = input;
      const filteredObj = Object.fromEntries(
        Object.entries(rest).filter(([_, value]) => value !== undefined),
      );

      try {
        await ctx.db
          .update(deals)
          .set(filteredObj)
          .where(eq(deals.id, input.dealId));
      } catch (e) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Could not update deal",
        });
      }

      return true;
    }),
  get: adminProcedure
    .input(
      z.object({
        dealId: z.string(),
      }),
    )
    .query(async ({ ctx, input }) => {
      const dealDb = await ctx.db
        .select()
        .from(deals)
        .where(eq(deals.id, input.dealId))
        .limit(1);

      const dbIncome = await ctx.db
        .select()
        .from(incomeRecords)
        .where(eq(incomeRecords.dealId, input.dealId));

      let customerIncome = 0;
      let lenderIncome = 0;

      for (const inc of dbIncome) {
        if (inc.fromCustomer) {
          customerIncome += inc.amount;
        } else {
          lenderIncome += inc.amount;
        }
      }

      if (!dealDb[0]) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Deal not found",
        });
      }

      return {
        ...dealDb[0],
        customerIncome,
        lenderIncome,
      };
    }),

  insertDealTask: adminProcedure
    .input(
      z.object({
        dealId: z.string(),
        text: z.string(),
        dueDate: z.date(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      await ctx.db.insert(tasks).values({
        id: createId(),
        dueDate: input.dueDate,
        dealId: input.dealId,
        text: input.text,
        complete: false,
      });

      return true;
    }),
  deleteDealTask: adminProcedure
    .input(
      z.object({
        taskId: z.string(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      try {
        await ctx.db.delete(tasks).where(eq(tasks.id, input.taskId));
      } catch (e) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Task not found",
        });
      }

      return true;
    }),
  updateDealTask: adminProcedure
    .input(
      z.object({
        taskId: z.string(),
        text: z.string().optional(),
        dueDate: z.date().optional(),
        complete: z.boolean().optional(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      try {
        await ctx.db
          .update(tasks)
          .set({
            text: input.text,
            dueDate: input.dueDate,
            complete: input.complete,
          })
          .where(eq(tasks.id, input.taskId));
      } catch (e) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Could not update task",
        });
      }

      return true;
    }),
  getTasks: adminProcedure
    .input(z.object({ dealId: z.string() }))
    .query(async ({ ctx, input }) => {
      const dbDealTasks = await ctx.db
        .select()
        .from(tasks)
        .where(eq(tasks.dealId, input.dealId))
        .orderBy(tasks.dueDate);

      if (dbDealTasks.length > 0) {
        const complete: DealTask[] = [];
        const all: DealTask[] = [];

        for (const t of dbDealTasks) {
          if (t.complete) {
            complete.push(t);
          } else {
            all.push(t);
          }
        }

        for (const t of complete) {
          all.push(t);
        }

        return all;
      }

      const dbDefaultTasks = await ctx.db.select().from(taskDefaults);

      const readyForInsert = dbDefaultTasks.map<DealTask>((t) => ({
        id: createId(),
        text: t.text,
        dealId: input.dealId,
        dueDate: dt.addDays(new Date(), 7),
        complete: false,
        createdAt: new Date(),
      }));

      await ctx.db.insert(tasks).values(readyForInsert);

      const defaultAdded = await ctx.db
        .select()
        .from(tasks)
        .where(eq(tasks.dealId, input.dealId))
        .orderBy(tasks.dueDate);

      return defaultAdded;
    }),
  insertNote: adminProcedure
    .input(
      z.object({
        dealId: z.string(),
        note: z.string(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      await ctx.db.insert(notes).values({
        id: createId(),
        note: input.note,
        dealId: input.dealId,
        userId: ctx.user.id,
      });
      return true;
    }),
  updateNote: adminProcedure
    .input(
      z.object({
        noteId: z.string(),
        note: z.string(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      try {
        await ctx.db
          .update(notes)
          .set({
            note: input.note,
          })
          .where(eq(notes.id, input.noteId));
      } catch (e) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Could not update note",
        });
      }
      return true;
    }),
  deleteNote: adminProcedure
    .input(
      z.object({
        noteId: z.string(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      try {
        await ctx.db.delete(notes).where(eq(notes.id, input.noteId));
      } catch (e) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Note not found",
        });
      }

      return true;
    }),
  getNotes: adminProcedure
    .input(
      z.object({
        dealId: z.string(),
      }),
    )
    .query(async ({ ctx, input }) => {
      return await ctx.db
        .select({
          id: notes.id,
          createdAt: notes.createdAt,
          firstName: users.firstName,
          lastName: users.lastName,
          note: notes.note,
        })
        .from(notes)
        .leftJoin(users, eq(users.id, notes.userId))
        .where(eq(notes.dealId, input.dealId))
        .orderBy(notes.createdAt);
    }),
});
