import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import { deals, DealTask, taskDefaults, tasks } from "@/db/schema";
import { createId } from "@/utils/nanoId";
import dt from "date-and-time";
import { postmark } from "@/server/services/postmark";
import { env } from "@/env.mjs";

export const dealsRouter = createTRPCRouter({
  create: publicProcedure
    .input(
      z.object({
        companyName: z.string().min(1).max(255),
        financeType: z.string().min(1).max(255),
        email: z.string().email().max(100),
        firstName: z.string().min(1).max(50),
        lastName: z.string().min(1).max(50),
        prevYearRevenue: z.number(),
        askAmount: z.number(),
        useOfFunds: z.string().min(1).max(1000),
        termLength: z.number(),
        timelineMonths: z.number(),
        financialStatements: z.string().min(1).max(255),
        amountRaised: z.number().optional(),
        ownerInvested: z.number().optional(),
        currentCash: z.number().optional(),
        referral: z.string().optional(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const id = createId();
      await ctx.db.insert(deals).values({
        id,
        companyName: input.companyName,
        financeType: input.financeType,
        askAmount: input.askAmount,
        email: input.email,
        firstName: input.firstName,
        lastName: input.lastName,
        prevYearRevenue: input.prevYearRevenue,
        useOfFunds: input.useOfFunds,
        termLength: input.termLength,
        timelineMonths: input.timelineMonths,
        financialStatements: input.financialStatements,
        amountRaised: input.amountRaised,
        ownerInvested: input.ownerInvested,
        currentCash: input.currentCash,
        referral: input.referral,
      });

      const dbDefaultTasks = await ctx.db.select().from(taskDefaults);

      const readyForInsert = dbDefaultTasks.map<DealTask>((t) => ({
        id: createId(),
        text: t.text,
        dealId: id,
        dueDate: dt.addDays(new Date(), 7),
        complete: false,
        createdAt: new Date(),
      }));

      await ctx.db.insert(tasks).values(readyForInsert);
      // send email to stauss
      await postmark.sendEmail({
        From: "V Financial Sourcing <no-reply@vfin.com>",
        To: env.ALERT_EMAIL,
        Subject: "VFIN - New Deal Submitted",
        TextBody: `A new deal has been submitted. Please review at https://vfin.com/admin/deals/${id}`,
      });

      // send email to customer with sign up link
      await postmark.sendEmail({
        From: "V Financial Sourcing <no-reply@vfin.com>",
        To: input.email,
        Subject: "Thank you for choosing V Financial Sourcing!",
        HtmlBody: `
<p>
Hello ${input.firstName},
</p>
<p>
Thank you for choosing V Financial Sourcing for your funding solution. We have received your form submission and are reviewing it now.
</p>
<p>
We will be in touch as soon as the review is finished. It usually doesn't take more than one or two business days.
</p>
<p>
The next step will be reviewing your submission with one of our specialists at your convenience. You can schedule that now <a href="https://vfin.youcanbook.me/">here</a>.
</p>
<p>
Thank you again! We look forward to finding you the perfect lending partner for your project.
</p>
<p>
The V Financial Sourcing Team
<br/>
www.vfin.com
</p>
`,
      });

      return true;
    }),
});
