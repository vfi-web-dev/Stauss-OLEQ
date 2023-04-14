import { createTRPCRouter } from "@/server/api/trpc";
import { adminRouter } from "@/server/api/routers/admin";
import { userRouter } from "@/server/api/routers/user";
import { dealsRouter } from "@/server/api/routers/deals";

export const appRouter = createTRPCRouter({
  admin: adminRouter,
  user: userRouter,
  deals: dealsRouter
});

// export type definition of API
export type AppRouter = typeof appRouter;
