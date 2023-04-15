import { adminDealsRouter } from "@/server/api/routers/admin/deals";
import { adminLendersRouter } from "@/server/api/routers/admin/lenders";
import { adminUserRouter } from "@/server/api/routers/admin/users";
import { createTRPCRouter } from "@/server/api/trpc";

export const adminRouter = createTRPCRouter({
  users: adminUserRouter,
  lenders: adminLendersRouter,
  deals: adminDealsRouter,
});
