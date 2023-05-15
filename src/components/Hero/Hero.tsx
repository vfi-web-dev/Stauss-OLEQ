import React from "react";
import clsx from "clsx";
import ImageSvg from "@/components/Hero/ImageSvg";

export default function Hero() {
  return (
    <div className={clsx(["bg-gradient-to-b from-teal-50 to-teal-100"])}>
      <div className={clsx(["text-center", "py-12", "max-w-2xl", "mx-auto"])}>
        <h1 className={clsx(["text-4xl", "font-semibold", "pb-6"])}>
          <span className={clsx(["text-sky-600"])}>Business</span>{" "}
          Lending Partners, Getting Your Business{"  "}
          <span className={clsx(["text-green-600"])}>Objectives Funded</span>
        </h1>
        <p className={clsx(["italic font-semibold"])}>
          Get connected with the right funding partner for your capital needs
          with V Financials Sourcing&apos;s vetted lender network, hassle-free
          and with no upfront fees.
        </p>
        <button
          className={clsx([
            "bg-sky-600",
            "text-white",
            "px-4",
            "py-2",
            "rounded-md",
            "mt-6",
          ])}
        >
          Get Started Today
        </button>
        <div className={clsx(["flex", "justify-center", "py-12"])}>
          <ImageSvg />
        </div>
      </div>
    </div>
  );
}
