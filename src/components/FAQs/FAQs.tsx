import React from "react";
import clsx from "clsx";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/Accordion";

export default function FAQs() {
  return (
    <div id="faqs" className={clsx(["py-12", "max-w-3xl", "mx-auto", "px-4"])}>
      <div className={clsx(["text-center"])}>
        <div className={clsx(["py-4"])}>
          <span
            className={clsx([
              "inline-flex",
              "items-center",
              "rounded-full",
              "bg-teal-50",
              "px-4",
              "py-1",
              "font-medium",
              "text-sky-700",
              "ring-1",
              "ring-inset",
              "ring-sky-600/10",
            ])}
          >
            F. A. Q.
          </span>
        </div>
        <h1 className={clsx(["text-4xl", "font-semibold"])}>
          Frequently Asked Questions
        </h1>
        <p className={clsx(["py-4"])}>
          We are here to answer all of your questions and address your concerns.
        </p>
      </div>
      <div
        className={clsx([
          "bg-sky-100",
          "rounded-2xl",
          "px-10",
          "sm:px-20",
          "py-6",
          "sm:py-12",
        ])}
      >
        <Accordion type="single" collapsible>
          <Item title="What is the fee for this service?">
            <p className={clsx(["pb-3"])}>
              We require no up-front fees and will never charge you if we cannot
              find a funding source to provide approved funding for your
              business.
            </p>
            <p className={clsx(["pb-3"])}>
              Upon approval, there is a 1/2% service fee of the approved amount.
              Followed by a 1% service fee once your transaction is fully
              funded.
            </p>
          </Item>
          <Item title="What size of loans can you accommodate?">
            <p className={clsx(["pb-3"])}>
              We work with a wide range of lenders that can provide loans
              between $250,000 and $250,000,000.
            </p>
            <p className={clsx(["pb-3"])}>
              The size of loan you qualify for is determined by many factors
              including current financial situation, business size, and the
              terms you are looking for.
            </p>
            <p className={clsx(["pb-3"])}>
              The V Financial Sourcing team will help you find the right loan
              for your business.
            </p>
          </Item>
          <Item title="What does the application process look like?">
            <p className={clsx(["pb-3"])}>
              Fill out the quick form above to give us a sense of the type of
              loan you are looking for.
            </p>
            <p className={clsx(["pb-3"])}>
              Within 3 business days, we will reach out and set up a meeting to
              discuss your business and financial situation so that we can find
              you the best lender.
            </p>
            <p className={clsx(["pb-3"])}>
              Once you have been connected with a lender, you will go through
              there application process and get funded.
            </p>
          </Item>
          <Item title="How long does the process take?">
            <p className={clsx(["pb-3"])}>
              We will reach out to you within a few days to setup a meeting to
              discuss the details of your situation.
            </p>
            <p className={clsx(["pb-3"])}>
              Depending on the lender and the loan details, most loans can be
              funded in 3-6 months.
            </p>
          </Item>
        </Accordion>
      </div>
    </div>
  );
}

const Item = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => {
  return (
    <AccordionItem
      className={clsx([
        "data-[state=open]:bg-white",
        "data-[state=open]:drop-shadow",
        "p-4",
        "rounded-2xl",
      ])}
      value={title}
    >
      <AccordionTrigger>{title}</AccordionTrigger>
      <AccordionContent className={clsx(["text-neutral-500"])}>
        {children}
      </AccordionContent>
    </AccordionItem>
  );
};
