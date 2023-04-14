
import { z } from "zod";
import { createTRPCRouter, adminProcedure } from "@/server/api/trpc";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";

export const adminLendersRouter = createTRPCRouter({
});
