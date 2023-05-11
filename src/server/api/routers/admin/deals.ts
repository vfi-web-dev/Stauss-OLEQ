import { z } from "zod";
import { adminProcedure, createTRPCRouter } from "@/server/api/trpc";
import {
  deals,
  DealTask,
  lenders,
  notes,
  taskDefaults,
  tasks,
  users,
} from "@/db/schema";
import { TRPCError } from "@trpc/server";
import { eq } from "drizzle-orm";
import { createId } from "@/utils/nanoId";
import dt from "date-and-time";

export const adminDealsRouter = createTRPCRouter({
  update: adminProcedure
    .input(
      z.object({
        id: z.string(),
        financeType: z.string().optional(),
        companyName: z.string().optional(),
        firstName: z.string().optional(),
        lastName: z.string().optional(),
        email: z.string().email().optional(),
        prevYearRevenue: z.number().optional(),
        askAmount: z.number().optional(),
        useOfFunds: z.string().optional(),
        termLength: z.number().optional(),
        timelineMonths: z.number().optional(),
        amountRaised: z.number().optional(),
        ownerInvested: z.number().optional(),
        currentCash: z.number().optional(),
        callTime: z.date().optional(),
        dueDate: z.date().optional(),
        closed: z.boolean().optional(),
      }),
    ).mutation(async ({ ctx, input }) => {
      const { id, ...rest } = input;
      try {
        await ctx.db.update(deals).set({
          ...rest,
        }).where(eq(deals.id, id));
      } catch (e) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Could not update deal",
        });
      }
      return true;
    }),
  assignLender: adminProcedure
    .input(
      z.object({
        dealId: z.string(),
        userId: z.string(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      await ctx.db
        .update(deals)
        .set({ lenderContact: input.userId })
        .where(eq(deals.id, input.dealId));

      return true;
    }),
  getAll: adminProcedure.query(async ({ ctx }) => {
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
        amountRaised: deals.amountRaised,
        ownerInvested: deals.ownerInvested,
        currentCash: deals.currentCash,
        callTime: deals.callTime,
        lenderFirstName: users.firstName,
        lenderLastName: users.lastName,
        lenderCompany: lenders.name,
        lenderContact: deals.lenderContact,
        taskId: tasks.id,
        dueDate: tasks.dueDate,
        closed: deals.closed,
      })
      .from(deals)
      .leftJoin(users, eq(users.id, deals.lenderContact))
      .leftJoin(lenders, eq(users.lenderId, lenders.id))
      .leftJoin(tasks, eq(tasks.dealId, deals.id))
      .orderBy(tasks.dueDate);

    type SingleDeal = typeof dealsDb[number];

    const uniqueDeals: SingleDeal[] = [];

    for (const d of dealsDb) {
      const included = uniqueDeals.find((incD) => d.id === incD.id);

      if (included) {
        continue;
      }

      uniqueDeals.push(d);
    }

    uniqueDeals.sort((a, b) => {
      if (a.closed === b.closed) {
        if (a.dueDate && b.dueDate) {
          return a.dueDate.getTime() - b.dueDate.getTime();
        } else {
          return -1;
        }
      }
      return a.closed ? 1 : -1;
    });

    return uniqueDeals;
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

      if (!dealDb[0]) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Deal not found",
        });
      }

      return dealDb[0];
    }),

  insertDealTask: adminProcedure
    .input(z.object(
      {
        dealId: z.string(),
        text: z.string(),
        dueDate: z.date(),
      },
    )).mutation(async ({ ctx, input }) => {
      await ctx.db.insert(tasks).values({
        id: createId(),
        dueDate: input.dueDate,
        dealId: input.dealId,
        text: input.text,
        complete: false,
      });

      return true;
    }),
  deleteDealTask: adminProcedure.input(z.object({
    taskId: z.string(),
  })).mutation(async ({ ctx, input }) => {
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
  updateDealTask: adminProcedure.input(z.object({
    taskId: z.string(),
    text: z.string().optional(),
    dueDate: z.date().optional(),
    complete: z.boolean().optional(),
  })).mutation(async ({ ctx, input }) => {
    try {
      await ctx.db.update(tasks).set({
        text: input.text,
        dueDate: input.dueDate,
        complete: input.complete,
      }).where(eq(tasks.id, input.taskId));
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
    .input(z.object({
      dealId: z.string(),
      note: z.string(),
    }))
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
    .input(z.object({
      noteId: z.string(),
      note: z.string(),
    })).mutation(async ({ ctx, input }) => {
      try {
        await ctx.db.update(notes).set({
          note: input.note,
        }).where(eq(notes.id, input.noteId));
      } catch (e) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Could not update note",
        });
      }
      return true;
    }),
  deleteNote: adminProcedure
    .input(z.object({
      noteId: z.string(),
    })).mutation(async ({ ctx, input }) => {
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
    .input(z.object({
      dealId: z.string(),
    }))
    .query(async ({ ctx, input }) => {
      return await ctx.db.select({
        id: notes.id,
        createdAt: notes.createdAt,
        firstName: users.firstName,
        lastName: users.lastName,
        note: notes.note,
      })
        .from(notes)
        .leftJoin(
          users,
          eq(users.id, notes.userId),
        ).where(
          eq(notes.dealId, input.dealId),
        ).orderBy(notes.createdAt);
    }),
});
