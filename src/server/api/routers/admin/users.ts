import { z } from "zod";
import { adminProcedure, createTRPCRouter } from "@/server/api/trpc";
import { lenders, users } from "@/db/schema";
import { TRPCError } from "@trpc/server";
import { createId } from "@/utils/nanoId";
import { eq } from "drizzle-orm";

export const adminUserRouter = createTRPCRouter({
  update: adminProcedure
    .input(
      z.object({
        id: z.string(),
        email: z.string().email().max(100),
        firstName: z.string().min(1).max(50),
        lastName: z.string().min(1).max(50),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      await ctx.db
        .update(users)
        .set({
          email: input.email,
          firstName: input.firstName,
          lastName: input.lastName,
        })
        .where(eq(users.id, input.id));

      return true;
    }),
  create: adminProcedure
    .input(
      z.object({
        email: z.string().email().max(100),
        firstName: z.string().min(1).max(50),
        lastName: z.string().min(1).max(50),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      await ctx.db
        .insert(users)
        .values({
          id: createId(),
          email: input.email,
          firstName: input.firstName,
          lastName: input.lastName,
        })
        .onDuplicateKeyUpdate({
          set: {
            email: input.email,
            firstName: input.firstName,
            lastName: input.lastName,
          },
        });

      return true;
    }),
  getAll: adminProcedure.query(async ({ ctx }) => {
    const dbUsers = await ctx.db
      .select({
        id: users.id,
        email: users.email,
        firstName: users.firstName,
        lastName: users.lastName,
        isAdmin: users.isAdmin,
        lenderName: lenders.name,
        lenderId: lenders.id,
      })
      .from(users)
      .leftJoin(lenders, eq(users.lenderId, lenders.id));

    return dbUsers;
  }),
  assignLender: adminProcedure
    .input(
      z.object({
        userId: z.string(),
        lenderId: z.string().or(z.null()),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      await ctx.db
        .update(users)
        .set({
          lenderId: input.lenderId ?? null,
        })
        .where(eq(users.id, input.userId));

      return true;
    }),
  toggleAdmin: adminProcedure
    .input(
      z.object({
        id: z.string(),
        isAdmin: z.boolean(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      if (input.id === ctx.user.id && input.isAdmin === false) {
        throw new TRPCError({
          message: "You cannot remove admin privileges from yourself",
          code: "BAD_REQUEST",
        });
      }

      await ctx.db
        .update(users)
        .set({
          isAdmin: input.isAdmin,
        })
        .where(eq(users.id, input.id));
    }),
  delete: adminProcedure
    .input(
      z.object({
        userId: z.string(),
      }),
    ).mutation(async ({ ctx, input }) => {
      try {
        await ctx.db.delete(users).where(eq(users.id, input.userId));
        return true;
      } catch (e) {
        throw new TRPCError({
          message: "User not found",
          code: "BAD_REQUEST",
        });
      }
    }),
});
