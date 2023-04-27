import React from "react";
import clsx from "clsx";
import HandshakeSVG from "@/components/InfoSection/HandshakeSVG";

export default function InfoSection() {
  return (
    <div id="how-it-works" className={clsx(["max-w-3xl", "mx-auto", "px-4"])}>
      <div className={clsx(["grid", "grid-cols-2", "gap-12", "items-center"])}>
        <div className={clsx(["flex", "col-span-2", "sm:col-span-1"])}>
          <HandshakeSVG />
        </div>
        <div
          className={clsx([
            "col-span-2",
            "sm:col-span-1",
            "text-center",
            "sm:text-left",
          ])}
        >
          <h3 className={clsx(["text-4xl", "font-semibold", "pb-6"])}>
            Managing Future Growth
          </h3>
          <p>
            Credit, capital markets, money, and investments. Basically, finance
            represents money management and the process of acquiring needed
            funds.
          </p>
        </div>
      </div>
    </div>
  );
}
