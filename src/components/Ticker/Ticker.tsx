import clsx from "clsx";
import * as React from "react";
import Marquee from "react-fast-marquee";

export default function Ticker() {
  return (
    <div
      className={clsx(["h-16", "text-center", "mb-16", "mt-8"])}
    >
      <h1 className={clsx(["py-4", "text-xl font-medium text-slate-500"])}>
        Recent Success Stories
      </h1>
      <Marquee className={clsx(["font-semibold", "text-lg"])}>
        <p className={clsx(["px-24"])}>
          Connected a Contracting company to a direct lender that was able to
          provide $6.5M in funding. This client was able to receive funds within
          8 business days from formal approval to completed funding.
        </p>
        <p className={clsx(["px-24"])}>
          Connected a Mining company that was formally approved for $19.5M for a
          range of needed mining equipment.
        </p>
        <p className={clsx(["px-24"])}>
          Connected a Mining company that was formally approved for $19.5M for a
          range of needed mining equipment.
        </p>
        <p className={clsx(["px-24"])}>
          Connected a Medical Response company with a direct lender that was
          able to provide a $12M approval for their aircraft, firetrucks,
          ambulances, vans, and other needed equipment.
        </p>
      </Marquee>
    </div>
  );
}
