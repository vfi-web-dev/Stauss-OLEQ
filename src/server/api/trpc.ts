import { type CreateNextContextOptions } from "@trpc/server/adapters/next";
import { prisma } from "@/server/db";
import type { User } from "@clerk/nextjs/dist/api";
import { getAuth, clerkClient } from "@clerk/nextjs/server";
import { initTRPC, TRPCError } from "@trpc/server";
import superjson from "superjson";

type AuthContext = {
  user: User | null;
};

const createInnerTRPCContext = ({ user }: AuthContext) => {
  return {
    user,
    prisma,
  };
};

export const createTRPCContext = async (opts: CreateNextContextOptions) => {
  const auth = getAuth(opts.req);
  const clerkUser = auth.userId
    ? await clerkClient.users.getUser(auth.userId)
    : null;

  return createInnerTRPCContext({ user: clerkUser });
};

const t = initTRPC.context<typeof createTRPCContext>().create({
  transformer: superjson,
  errorFormatter({ shape }) {
    return shape;
  },
});

const isAuthed = (requiredPermission?: "ADMIN") =>
  t.middleware(async ({ next, ctx }) => {
    if (!ctx.user) {
      throw new TRPCError({
        code: "UNAUTHORIZED",
        message: "You do not have permission to access this resource",
      });
    }

    const email = getEmail(ctx.user);

    if (!email) {
      throw new TRPCError({
        code: "UNAUTHORIZED",
        message: "You do not have permission to access this resource",
      });
    }

    const dbUser = await ctx.prisma.user.upsert({
      where: {
        email: email,
      },
      update: {
        firstName: ctx.user.firstName,
        lastName: ctx.user.lastName,
      },
      create: {
        email: email ?? "",
        firstName: ctx.user.firstName,
        lastName: ctx.user.lastName,
      },
    });

    if(requiredPermission === "ADMIN" && !dbUser.isAdmin) {
      throw new TRPCError({
        code: "UNAUTHORIZED",
        message: "You do not have permission to access this resource",
      });
    }

    return next({
      ctx: {
        user: dbUser,
      },
    });
  });

const getEmail = (user: User) => {
  return user.emailAddresses.find(
    (email) => email.id === user.primaryEmailAddressId
  )?.emailAddress;
};

export const createTRPCRouter = t.router;

export const publicProcedure = t.procedure;
export const protectedProcedure = t.procedure.use(isAuthed());
export const adminProcedure = t.procedure.use(isAuthed("ADMIN"));
