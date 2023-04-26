import React from "react";
import clsx from "clsx";
import HandshakeSVG from "@/components/InfoSection/HandshakeSVG";

export default function InfoSection() {
  return (
    <div id="how-it-works" className={clsx(["max-w-3xl", "mx-auto"])}>
      <div className={clsx(["grid", "grid-cols-2", "gap-12", "items-center"])}>
        <div className={clsx(["flex"])}>
          <HandshakeSVG />
        </div>
        <div>
          <h3 className={clsx(["text-5xl", "font-semibold", "pb-6"])}>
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
