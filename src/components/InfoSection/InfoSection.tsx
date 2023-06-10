import React from "react";
import clsx from "clsx";
import Image from "next/image";

export default function InfoSection() {
  return (
    <div id="how-it-works" className={clsx(["max-w-3xl", "mx-auto", "px-4"])}>
      <div className={clsx(["grid", "grid-cols-2", "gap-12", "items-center"])}>
        <div className={clsx(["relative", "h-48", "w-72"])}>
          <Image
            src="/compHover.png"
            fill
            alt="hovering computer"
          />
        </div>
        <div
          className={clsx([
            "col-span-2",
            "sm:col-span-1",
            "text-center",
            "sm:text-left",
          ])}
        >
          <h3
            className={clsx(["text-4xl", "font-semibold font-serif", "pb-6"])}
          >
            Grow <span className={clsx(["text-sky-600"])}>Your Business</span>
            {" "}
            With Us
          </h3>
          <p>
            The V Financial Sourcing team is dedicated to growing your business
            by connecting you with the best lender for your situation.
          </p>
        </div>
      </div>
    </div>
  );
}
