import { z } from "zod";
import { adminProcedure, createTRPCRouter } from "@/server/api/trpc";
import { TRPCError } from "@trpc/server";
import { createId } from "@/utils/nanoId";
import { eq } from "drizzle-orm";
import { DealTask, taskDefaults, tasks } from "@/db/schema";
import dt from "date-and-time";

export const adminTasksRouter = createTRPCRouter({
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
  getForDeal: adminProcedure
    .input(z.object({ dealId: z.string() }))
    .query(async ({ ctx, input }) => {
      const dbDealTasks = await ctx.db
        .select()
        .from(tasks)
        .where(eq(tasks.dealId, input.dealId))
        .orderBy(tasks.dueDate);

      console.log(dbDealTasks);

      if (dbDealTasks.length > 0) {
        return dbDealTasks;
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
  createDefault: adminProcedure
    .input(
      z.object({
        text: z.string().max(512),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      await ctx.db.insert(taskDefaults).values({
        id: createId(),
        text: input.text,
      });

      return true;
    }),
  updateDefault: adminProcedure
    .input(
      z.object({
        taskDefaultId: z.string(),
        text: z.string().max(512),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      await ctx.db
        .update(taskDefaults)
        .set({
          text: input.text,
        })
        .where(eq(taskDefaults.id, input.taskDefaultId));

      return true;
    }),

  deleteDefault: adminProcedure
    .input(
      z.object({
        taskDefaultId: z.string(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      try {
        await ctx.db
          .delete(taskDefaults)
          .where(eq(taskDefaults.id, input.taskDefaultId));
      } catch (err) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Cannot delete default task",
        });
      }

      return true;
    }),
  getDefaults: adminProcedure.query(async ({ ctx }) => {
    const dbTaskDefaults = await ctx.db.select().from(taskDefaults);

    return dbTaskDefaults;
  }),
});
