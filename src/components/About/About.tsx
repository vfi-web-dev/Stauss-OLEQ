import React from "react";
import clsx from "clsx";
import AboutSvg from "@/components/About/AboutSvg";

export default function About() {
  return (
    <div id="about" className={clsx(["pt-36", "max-w-3xl", "mx-auto", "px-6"])}>
      <div
        className={clsx([
          "grid",
          "grid-cols-2",
          "gap-4",
          "items-center",
          // "text-center",
        ])}
      >
        <div className={clsx(["col-span-2", "sm:col-span-1"])}>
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
              ABOUT
            </span>
          </div>
          <h1 className={clsx(["text-4xl", "font-semibold"])}>
            About Lending Management
          </h1>
          <p className={clsx(["pt-4"])}>
            V Financial Sourcing is a capital connection platform designed to
            connect clients with the right lender for their equipment & project
            funding needs. Our team understands the uncertainty of when an
            organization may need to explore financing options, and the
            purchasing and projects are moving targets.
          </p>
        </div>
        <div className={clsx(["flex", "col-span-2", "sm:col-span-1"])}>
          <AboutSvg />
        </div>
      </div>
      <p className={clsx(["pt-3"])}>
        By providing initial information, V Financial Sourcing will connect you
        with a vetted lender that matches your organization&apos;s needs to
        ensure a good fit and set up a meeting with you at your convenience.
      </p>
      <p className={clsx(["pt-3"])}>
        With no upfront fees, our team is dedicated to working with our lender
        network to ultimately provide you and your team with competitive and
        favorable terms to obtain an approval and provide funding for your
        equipment and projects.
      </p>
      <p className={clsx(["pt-3"])}>
        Our goal is to take the back and forth out of finding a funding partner
        and to provide a connection that works best for the borrower. Once a
        connection is made, our lenders will be ready to obtain the needed
        information and will be ready to move quickly with a term sheet for your
        review.
      </p>
    </div>
  );
}
