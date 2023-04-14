import { type CreateNextContextOptions } from "@trpc/server/adapters/next";
import type { User } from "@clerk/nextjs/dist/api";
import { getAuth, clerkClient } from "@clerk/nextjs/server";
import { initTRPC, TRPCError } from "@trpc/server";
import superjson from "superjson";
import db from "@/db";
import { users } from "@/db/schema";
import { createId } from "@/utils/nanoId";
import { eq } from "drizzle-orm/expressions";

type AuthContext = {
  user: User | null;
};

const createInnerTRPCContext = ({ user }: AuthContext) => {
  return {
    user,
    db,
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

    await ctx.db
      .insert(users)
      .values({
        id: createId(),
        email,
        firstName: ctx.user.firstName,
        lastName: ctx.user.lastName,
      })
      .onDuplicateKeyUpdate({
        set: { email },
      });

    const dbUsers = await db
      .select({
        id: users.id,
        isAdmin: users.isAdmin,
        email: users.email,
      })
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    const user = dbUsers[0];

    if (!user)
      throw new TRPCError({
        code: "UNAUTHORIZED",
      });

    if (requiredPermission === "ADMIN" && !user.isAdmin) {
      throw new TRPCError({
        code: "UNAUTHORIZED",
        message: "You do not have permission to access this resource",
      });
    }

    return next({
      ctx: {
        user: {
          id: user.id,
          email: user.email,
          isAdmin: user.isAdmin,
        },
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
