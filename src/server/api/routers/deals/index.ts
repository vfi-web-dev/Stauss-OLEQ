import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import { deals } from "@/db/schema";
import { eq } from "drizzle-orm";
import { createId } from "@/utils/nanoId";

export const dealsRouter = createTRPCRouter({
  create: publicProcedure
    .input(
      z.object({
        companyName: z.string().min(1).max(255),
        financeType: z.string().min(1).max(255),
        email: z.string().email().max(100),
        firstName: z.string().min(1).max(50),
        lastName: z.string().min(1).max(50),
        prevYearRevenue: z.number(),
        askAmount: z.number(),
        useOfFunds: z.string().min(1).max(1000),
        termLength: z.number(),
        timelineMonths: z.number(),
        financialStatements: z.string().min(1).max(255),
        amountRaised: z.number().optional(),
        ownerInvested: z.number().optional(),
        currentCash: z.number().optional(),
        callTime: z.string(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      await ctx.db.insert(deals).values({
        id: createId(),
        companyName: input.companyName,
        financeType: input.financeType,
        askAmount: input.askAmount,
        email: input.email,
        firstName: input.firstName,
        lastName: input.lastName,
        prevYearRevenue: input.prevYearRevenue,
        useOfFunds: input.useOfFunds,
        termLength: input.termLength,
        timelineMonths: input.timelineMonths,
        financialStatements: input.financialStatements,
        amountRaised: input.amountRaised,
        ownerInvested: input.ownerInvested,
        currentCash: input.currentCash,
        callTime: new Date(input.callTime),
      });

      return true;
    }),
});
