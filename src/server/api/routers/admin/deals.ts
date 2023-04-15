import { z } from "zod";
import { createTRPCRouter, adminProcedure } from "@/server/api/trpc";
import { deals, lenderUsers, lenders, users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { createId } from "@/utils/nanoId";

export const adminDealsRouter = createTRPCRouter({
  getAll: adminProcedure.query(async ({ ctx }) => {
    const dealsDb = await ctx.db.select().from(deals);
    // .leftJoin(users, eq(deals.lenderContact, users.id))
    // .leftJoin(lenderUsers, eq(users.id, lenderUsers.userId))
    // .leftJoin(lenders, eq(lenderUsers.lenderId, lenders.id));

    return dealsDb;
  }),
});
