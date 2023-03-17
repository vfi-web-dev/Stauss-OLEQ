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
});
