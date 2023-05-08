import { z } from "zod";
import { createTRPCRouter, adminProcedure } from "@/server/api/trpc";
import { deals, lenders, users } from "@/db/schema";
import { TRPCError } from "@trpc/server";
import { eq } from "drizzle-orm/expressions";

export const adminDealsRouter = createTRPCRouter({
  assignLender: adminProcedure
    .input(
      z.object({
        dealId: z.string(),
        userId: z.string(),
      })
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
      })
      .from(deals)
      .leftJoin(users, eq(users.id, deals.lenderContact))
      .leftJoin(lenders, eq(users.lenderId, lenders.id));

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
