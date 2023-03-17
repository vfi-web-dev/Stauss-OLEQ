import { z } from "zod";
import { createTRPCRouter, adminProcedure } from "@/server/api/trpc";

export const adminUserRouter = createTRPCRouter({
  hello: adminProcedure
    .input(z.object({ text: z.string() }))
    .query(({ input, ctx }) => {
      return {
        greeting: `Hello ${ctx.user.firstName ?? "stranger"}! You said: ${
          input.text
        }`,
      };
    }),
  getAll: adminProcedure.query(async ({ ctx }) => {
    const users = await ctx.prisma.user.findMany({
      orderBy: {
        lastName: "asc",
      },
    });
    return users;
  }),
  toggleAdmin: adminProcedure
    .input(
      z.object({
        id: z.string(),
        isAdmin: z.boolean(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const user = await ctx.prisma.user.update({
        where: { id: input.id },
        data: { isAdmin: input.isAdmin },
      });
      return user;
    }),
});
