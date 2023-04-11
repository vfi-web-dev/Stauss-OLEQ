import { users } from "@/db/schema";
import { createTRPCRouter, protectedProcedure } from "@/server/api/trpc";
import { TRPCError } from "@trpc/server";
import { eq } from "drizzle-orm";

export const userRouter = createTRPCRouter({
  me: protectedProcedure.query(async ({ ctx }) => {
    const dbUsers = await ctx.db
      .select()
      .from(users)
      .where(eq(users.id, ctx.user.id));

    if (!dbUsers[0]) {
      throw new TRPCError({
        code: "UNAUTHORIZED",
      });
    }

    return dbUsers[0];
  }),
});
