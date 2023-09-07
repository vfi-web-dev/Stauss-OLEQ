import React from "react";
import clsx from "clsx";
import { useInView } from "react-intersection-observer";
import Image from "next/image";
import LogoSvg from "@/components/LogoSvg/LogoSvg";
import { cn } from "@/lib/utils";

export default function About() {
  const { ref } = useInView();

  return (
    <div ref={ref} id="about">
      <div className={clsx(["py-24", "max-w-3xl", "mx-auto", "px-6"])}>
        <div className={clsx(["grid", "grid-cols-2", "gap-4", "items-center"])}>
          <div className={clsx(["col-span-2", "sm:col-span-1"])}>
            <h1
              className={clsx([
                "text-5xl",
                "font-serif font-medium",
                "text-center",
                "sm:text-left",
              ])}
            >
              About{" "}
              <span className={clsx(["text-sky-600"])}>
                V Financial Sourcing
              </span>
            </h1>
            <p className={clsx(["pt-4", "flex"])}>
              <span className={cn(["pr-4"])}>
                <LogoSvg className={cn(["fill-white", "h-6", "w-6"])} />
              </span>
              V Financial Sourcing is a capital connection service designed to
              connect clients with the right lender for their debt financing
              solutions. Our team understands the uncertainty of when an
              organization may need to explore and execute funding solutions and
              alternative sources of capital.
            </p>
          </div>
          <div
            className={clsx(["hidden", "sm:block", "h-80", "w-80", "relative"])}
          >
            <Image src="/meetingMoney.png" alt="Meeting with money" fill />
          </div>
        </div>
        <div
          className={clsx(["sm:hidden", "mx-auto", "h-80", "w-80", "relative"])}
        >
          <Image src="/meetingMoney.png" alt="Meeting with money" fill />
        </div>
        <p className={clsx(["pt-3", "flex"])}>
          <span className={cn(["pr-4"])}>
            <LogoSvg className={cn(["fill-white", "h-6", "w-6"])} />
          </span>
          By providing initial information, V Financial Sourcing will connect
          you with a vetted lender that matches your organization&apos;s needs
          to ensure a good fit and set up a meeting with you at your
          convenience.
        </p>
        <p className={clsx(["pt-3", "flex"])}>
          <span className={cn(["pr-4"])}>
            <LogoSvg className={cn(["fill-white", "h-6", "w-6"])} />
          </span>
          Currently with no fees to the client, our team is dedicated to working
          with our trusted network of lenders to ultimately provide you with
          competitive and favorable terms to obtain an approval and provide
          funding solutions for your debt financing needs.
        </p>
        <p className={clsx(["pt-3", "flex"])}>
          <span className={cn(["pr-4"])}>
            <LogoSvg className={cn(["fill-white", "h-6", "w-6"])} />
          </span>
          Our goal is to take the back and forth out of finding a funding
          partner and to facilitate a connection that works best for the
          borrower. Once a connection is made, our lenders will be ready to
          obtain the needed information and will be ready to move quickly to
          provide a term sheet for your review.
        </p>
      </div>
    </div>
  );
}
