import clsx from "clsx";
import * as React from "react";
import Marquee from "react-fast-marquee";

export default function LenderStream() {
  return (
    <div
      className={clsx(["h-16", "text-center", "mb-16", "mt-8"])}
    >
      <h1 className={clsx(["py-4", "text-xl font-medium text-slate-500"])}>
        50+ Trusted Lending Partners
      </h1>
      <Marquee className={clsx([""])}>
        <p className={clsx(["px-24"])}>1</p>
        <p className={clsx(["px-24"])}>1</p>
        <p className={clsx(["px-24"])}>1</p>
        <p className={clsx(["px-24"])}>1</p>
        <p className={clsx(["px-24"])}>1</p>
        <p className={clsx(["px-24"])}>1</p>
        <p className={clsx(["px-24"])}>1</p>
      </Marquee>
    </div>
  );
}
