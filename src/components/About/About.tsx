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
          "text-center",
        ])}
      >
        <div className={clsx(["col-span-2", "sm:col-span-1"])}>
          <div className={clsx(["py-4"])}>
            <span className="inline-flex items-center rounded-full bg-teal-50 px-4 py-1 font-medium text-sky-700 ring-1 ring-inset ring-sky-600/10">
              ABOUT
            </span>
          </div>
          <h1 className={clsx(["text-4xl", "font-semibold"])}>
            About Lending Management
          </h1>
          <p className={clsx(["pt-4"])}>
            Lending, leverage or debt, credit, capital markets, money, and
            investments. Basically, finance represents money management and the
            process of acquiring needed funds.
          </p>
        </div>
        <div className={clsx(["flex", "col-span-2", "sm:col-span-1"])}>
          <AboutSvg />
        </div>
      </div>
    </div>
  );
}
