import React from "react";
import clsx from "clsx";
import { useInView } from "react-intersection-observer";
import { Transition } from "@headlessui/react";
import Image from "next/image";

export default function About() {
  const { ref, inView } = useInView();

  return (
    <div
      ref={ref}
      id="about"
    >
      {/* <Transition */}
      {/*   show={inView} */}
      {/*   enter="transition-all duration-1000" */}
      {/*   enterFrom="opacity-0" */}
      {/*   enterTo="opacity-100" */}
      {/*   leave="transition-all duration-100" */}
      {/*   leaveFrom="opacity-100" */}
      {/*   leaveTo="opacity-0" */}
      {/* > */}
      <div
        className={clsx(["py-24", "max-w-3xl", "mx-auto", "px-6"])}
      >
        <div
          className={clsx([
            "grid",
            "grid-cols-2",
            "gap-4",
            "items-center",
            "text-center",
            "sm:text-left",
          ])}
        >
          <div className={clsx(["col-span-2", "sm:col-span-1"])}>
            <h1 className={clsx(["text-5xl", "font-medium font-serif"])}>
              About{" "}
              <span className={clsx(["text-sky-600"])}>
                V Financial Sourcing
              </span>
            </h1>
            <p className={clsx(["pt-4"])}>
              V Financial Sourcing is a capital connection platform designed to
              connect clients with the right lender for their equipment &
              project funding needs. Our team understands the uncertainty of
              when an organization may need to explore financing options, and
              the purchasing and projects are moving targets.
            </p>
          </div>
          <div
            className={clsx([
              "h-80",
              "w-80",
              "relative",
            ])}
          >
            <Image
              src="/meetingMoney.png"
              alt="Meeting with money"
              fill
            />
          </div>
        </div>
        <p className={clsx(["pt-3", "text-center sm:text-left"])}>
          By providing initial information, V Financial Sourcing will connect
          you with a vetted lender that matches your organization&apos;s needs
          to ensure a good fit and set up a meeting with you at your
          convenience.
        </p>
        <p className={clsx(["pt-3", "text-center sm:text-left"])}>
          With no upfront fees, our team is dedicated to working with our lender
          network to ultimately provide you and your team with competitive and
          favorable terms to obtain an approval and provide funding for your
          equipment and projects.
        </p>
        <p className={clsx(["pt-3", "text-center sm:text-left"])}>
          Our goal is to take the back and forth out of finding a funding
          partner and to provide a connection that works best for the borrower.
          Once a connection is made, our lenders will be ready to obtain the
          needed information and will be ready to move quickly with a term sheet
          for your review.
        </p>
      </div>
      {/* </Transition> */}
    </div>
  );
}
