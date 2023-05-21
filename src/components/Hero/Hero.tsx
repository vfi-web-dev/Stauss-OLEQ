import React from "react";
import clsx from "clsx";
import ImageSvg from "@/components/Hero/ImageSvg";

export default function Hero() {
  return (
    <div
      className={clsx([
        "bg-gradient-to-b",
        "from-blue-800",
        "bg-gradient-to-r",
        "to-blue-700",
      ])}
    >
      <div className={clsx(["text-center", "py-12", "max-w-2xl", "mx-auto"])}>
        <h1
          className={clsx([
            "text-4xl",
            "font-semibold",
            "pb-6",
            "text-white",
            "font-serif",
          ])}
        >
          Business Lending Partners, Getting Your Business{"  "}
          Objectives Funded
        </h1>
        <p className={clsx(["italic font-semibold", "text-white"])}>
          Get connected with the right funding partner for your capital needs
          with V Financials Sourcing&apos;s vetted lender network, hassle-free
          and with no upfront fees.
        </p>
        <button
          className={clsx([
            "bg-white",
            "text-black",
            "px-5",
            "py-3",
            "rounded-md",
            "mt-6",
            "text-xl",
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
