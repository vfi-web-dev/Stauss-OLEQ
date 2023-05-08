import { z } from "zod";
import { createTRPCRouter, adminProcedure } from "@/server/api/trpc";
import { TRPCError } from "@trpc/server";
import { createId } from "@/utils/nanoId";
import { eq } from "drizzle-orm/expressions";
import { taskDefaults, tasks } from "@/db/schema";

export const adminTasksRouter = createTRPCRouter({
  getForDeal: adminProcedure
    .input(z.object({ dealId: z.string() }))
    .query(async ({ ctx, input }) => {
      const dbDealTasks = await ctx.db
        .select()
        .from(tasks)
        .where(eq(tasks.dealId, input.dealId));

      console.log(dbDealTasks);

      if (dbDealTasks.length > 0) {
        return dbDealTasks;
      }
    }),
  createDefault: adminProcedure
    .input(
      z.object({
        text: z.string().max(512),
      })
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
      })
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
      })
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
