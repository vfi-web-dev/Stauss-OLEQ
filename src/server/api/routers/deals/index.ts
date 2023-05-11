import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import { deals, DealTask, taskDefaults, tasks } from "@/db/schema";
import { createId } from "@/utils/nanoId";
import dt from "date-and-time";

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
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const id = createId();
      await ctx.db.insert(deals).values({
        id,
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
      });

      const dbDefaultTasks = await ctx.db.select().from(taskDefaults);

      const readyForInsert = dbDefaultTasks.map<DealTask>((t) => ({
        id: createId(),
        text: t.text,
        dealId: id,
        dueDate: dt.addDays(new Date(), 7),
        complete: false,
        createdAt: new Date(),
      }));

      await ctx.db.insert(tasks).values(readyForInsert);

      return true;
    }),
});
