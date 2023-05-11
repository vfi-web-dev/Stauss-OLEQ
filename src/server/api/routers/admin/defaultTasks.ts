import { z } from "zod";
import { adminProcedure, createTRPCRouter } from "@/server/api/trpc";
import { TRPCError } from "@trpc/server";
import { createId } from "@/utils/nanoId";
import { eq } from "drizzle-orm";
import { taskDefaults } from "@/db/schema";

export const adminDefaultTasksRouter = createTRPCRouter({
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
