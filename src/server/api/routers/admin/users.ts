import { z } from "zod";
import { createTRPCRouter, adminProcedure } from "@/server/api/trpc";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";

export const adminUserRouter = createTRPCRouter({
  getAll: adminProcedure.query(async ({ ctx }) => {
    const dbUsers = await ctx.db.select().from(users);

    return dbUsers;
  }),
  toggleAdmin: adminProcedure
    .input(
      z.object({
        id: z.string(),
        isAdmin: z.boolean(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      await ctx.db
        .update(users)
        .set({
          isAdmin: input.isAdmin,
        })
        .where(eq(users.id, input.id));
    }),
});
