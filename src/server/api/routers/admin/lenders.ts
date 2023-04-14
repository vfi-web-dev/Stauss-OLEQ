import { z } from "zod";
import { createTRPCRouter, adminProcedure } from "@/server/api/trpc";
import { deals, lenderUsers, lenders, users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { createId } from "@/utils/nanoId";

export const adminLendersRouter = createTRPCRouter({
  getAll: adminProcedure.query(async ({ ctx }) => {
    const lendersDb = await ctx.db
      .select({
        id: lenders.id,
        name: lenders.name,
        createdAt: lenders.createdAt,
        // deals: deals.id,
      })
      .from(lenders)
      .leftJoin(lenderUsers, eq(lenders.id, lenderUsers.lenderId))
      .leftJoin(users, eq(lenderUsers.userId, users.id))
      .leftJoin(deals, eq(users.id, deals.lenderContact));

    return lendersDb;
  }),
  get: adminProcedure
    .input(
      z.object({
        lenderId: z.string(),
      })
    )
    .query(async ({ ctx, input }) => {
      const lenderDb = await ctx.db
        .select()
        .from(lenders)
        .leftJoin(lenderUsers, eq(lenders.id, lenderUsers.lenderId))
        .leftJoin(users, eq(lenderUsers.userId, users.id))
        .leftJoin(deals, eq(users.id, deals.lenderContact))
        .where(eq(lenders.id, input.lenderId));

      return lenderDb;
    }),
  update: adminProcedure
    .input(
      z.object({
        lenderId: z.string(),
        name: z.string(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      await ctx.db
        .update(lenders)
        .set({
          name: input.name,
        })
        .where(eq(lenders.id, input.lenderId));

      return true;
    }),
  create: adminProcedure
    .input(
      z.object({
        name: z.string(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const lenderDb = await ctx.db
        .select({
          id: lenders.id,
        })
        .from(lenders)
        .where(eq(lenders.name, input.name));

      if (lenderDb.length > 0) {
        throw new Error("Lender already exists");
      }

      await ctx.db.insert(lenders).values({
        id: createId(),
        name: input.name,
      });

      return true;
    }),
});
