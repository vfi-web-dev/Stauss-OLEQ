import { z } from "zod";
import { adminProcedure, createTRPCRouter } from "@/server/api/trpc";
import { lenders, users } from "@/db/schema";
import { TRPCError } from "@trpc/server";
import { createId } from "@/utils/nanoId";
import { eq } from "drizzle-orm";

export const incomeRecordsRouter = createTRPCRouter({});
