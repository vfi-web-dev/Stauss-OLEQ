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
          <span className="inline-flex items-center rounded-full bg-teal-50 px-4 py-1 font-medium text-sky-700 ring-1 ring-inset ring-sky-600/10">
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
          <AccordionItem
            className={clsx([
              "data-[state=open]:bg-white",
              "data-[state=open]:drop-shadow",
              "p-4",
              "rounded-2xl",
            ])}
            value="item1"
          >
            <AccordionTrigger>Is It Accessible?</AccordionTrigger>
            <AccordionContent className={clsx(["text-neutral-500"])}>
              Yes it is
            </AccordionContent>
          </AccordionItem>
          <AccordionItem
            className={clsx([
              "data-[state=open]:bg-white",
              "data-[state=open]:drop-shadow",
              "p-4",
              "rounded-2xl",
            ])}
            value="item2"
          >
            <AccordionTrigger>What is a bank?</AccordionTrigger>
            <AccordionContent className={clsx(["text-neutral-500"])}>
              Yes it is
            </AccordionContent>
          </AccordionItem>
          <AccordionItem
            className={clsx([
              "data-[state=open]:bg-white",
              "data-[state=open]:drop-shadow",
              "p-4",
              "rounded-2xl",
            ])}
            value="item3"
          >
            <AccordionTrigger>How Much does it cost?</AccordionTrigger>
            <AccordionContent className={clsx(["text-neutral-500"])}>
              Yes it is
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  );
}
