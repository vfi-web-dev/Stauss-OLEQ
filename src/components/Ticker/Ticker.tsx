import { cn } from "@/lib/utils";
import * as React from "react";
import Marquee from "react-fast-marquee";

export default function Ticker() {
  return (
    <div
      className={cn([
        "h-16",
        "text-center",
        "mb-20",
      ])}
    >
      <h1 className={cn(["py-4", "text-2xl", "font-semibold"])}>
        Recent Success Stories
      </h1>
      <Marquee
        className={cn([
          "font-semibold",
          "text-xl",
          "py-4",
          "mb-6",
          "-mt-1",
        ])}
      >
        <p className={cn(["px-24"])}>
          $6.5M within 8 days for a Contracting company
        </p>
        <p className={cn(["px-24"])}>
          $19.5M for mining equipment.
        </p>
        <p className={cn(["px-24"])}>
          $5M for a Merchant Wholesaler for their US and Mexico operations
        </p>
        <p className={cn(["px-24"])}>
          $12M for Medical Response company
        </p>
      </Marquee>
    </div>
  );
}
