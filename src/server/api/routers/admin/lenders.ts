import { z } from "zod";
import { adminProcedure, createTRPCRouter } from "@/server/api/trpc";
import { deals, lenders, users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { createId } from "@/utils/nanoId";
import { TRPCError } from "@trpc/server";

export const adminLendersRouter = createTRPCRouter({
  allIndividuals: adminProcedure.query(async ({ ctx }) => {
    const dbLenders = await ctx.db
      .select({
        lenderName: lenders.name,
        id: users.id,
        firstName: users.firstName,
        lastName: users.lastName,
      })
      .from(lenders)
      .innerJoin(users, eq(lenders.id, users.lenderId))
      .orderBy(lenders.name);

    return dbLenders;
  }),
  getAll: adminProcedure.query(async ({ ctx }) => {
    const lendersDb = await ctx.db
      .select({
        id: lenders.id,
        name: lenders.name,
        createdAt: lenders.createdAt,
      })
      .from(lenders);

    return lendersDb;
  }),
  get: adminProcedure
    .input(
      z.object({
        lenderId: z.string(),
      }),
    )
    .query(async ({ ctx, input }) => {
      const lenderDb = await ctx.db
        .select()
        .from(lenders)
        .leftJoin(users, eq(lenders.id, users.lenderId))
        .leftJoin(deals, eq(users.id, deals.lenderContact))
        .where(eq(lenders.id, input.lenderId));

      return lenderDb;
    }),
  update: adminProcedure
    .input(
      z.object({
        lenderId: z.string(),
        name: z.string(),
      }),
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
      }),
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
  delete: adminProcedure
    .input(
      z.object({
        lenderId: z.string(),
      }),
    ).mutation(async ({ ctx, input }) => {
      try {
        await ctx.db.delete(lenders).where(eq(lenders.id, input.lenderId));
      } catch (e) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Could not delete lender",
        });
      }
    }),
});
