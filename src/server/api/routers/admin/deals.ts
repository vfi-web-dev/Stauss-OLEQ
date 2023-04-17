import { z } from "zod";
import { createTRPCRouter, adminProcedure } from "@/server/api/trpc";
import { deals,  lenders, users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { createId } from "@/utils/nanoId";
import { TRPCError } from "@trpc/server";

export const adminDealsRouter = createTRPCRouter({
  getAll: adminProcedure.query(async ({ ctx }) => {
    const dealsDb = await ctx.db.select().from(deals);
    // .leftJoin(users, eq(deals.lenderContact, users.id))
    // .leftJoin(lenderUsers, eq(users.id, lenderUsers.userId))
    // .leftJoin(lenders, eq(lenderUsers.lenderId, lenders.id));

    return dealsDb;
  }),
  get: adminProcedure
    .input(
      z.object({
        dealId: z.string(),
      })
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
});
