import { z } from "zod";
import { adminProcedure, createTRPCRouter } from "@/server/api/trpc";
import { incomeRecords } from "@/db/schema";
import { createId } from "@/utils/nanoId";
import { eq } from "drizzle-orm";
import { TRPCError } from "@trpc/server";

export const incomeRecordsRouter = createTRPCRouter({
  insert: adminProcedure.input(z.object({
    dealId: z.string(),
    amount: z.number().int(),
    fromCustomer: z.boolean(),
  })).mutation(
    async ({ ctx, input }) => {
      await ctx.db.insert(incomeRecords).values({
        id: createId(),
        dealId: input.dealId,
        amount: input.amount,
        fromCustomer: input.fromCustomer,
      });

      return true;
    },
  ),
  update: adminProcedure.input(z.object({
    incomerecordId: z.string(),
    amount: z.number().int(),
    fromCustomer: z.boolean(),
  })).mutation(async ({ ctx, input }) => {
    await ctx.db.update(incomeRecords).set({
      fromCustomer: input.fromCustomer,
      id: input.incomerecordId,
      amount: input.amount,
    });
  }),
  delete: adminProcedure.input(z.object({
    incomerecordId: z.string(),
  })).mutation(async ({ ctx, input }) => {
    try {
      await ctx.db.delete(incomeRecords).where(
        eq(incomeRecords.id, input.incomerecordId),
      );
    } catch (e) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "Income Record not found",
      });
    }
  }),
  getForDeal: adminProcedure.input(z.object({
    dealId: z.string(),
  })).query(async ({ ctx, input }) => {
    return await ctx.db.select().from(incomeRecords).where(
      eq(incomeRecords.dealId, input.dealId),
    );
  }),
});
