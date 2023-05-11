import React from "react";
import clsx from "clsx";
import { BarChart4Icon, LandmarkIcon, PieChartIcon } from "lucide-react";

export default function HowItWorks() {
  return (
    <div id="how-it-works" className={clsx(["py-12", "max-w-3xl", "mx-auto"])}>
      <div className={clsx(["text-center"])}>
        <div className={clsx(["py-4"])}>
          <span
            className={clsx([
              "inline-flex",
              "items-center",
              "rounded-full",
              "bg-green-50",
              "px-4",
              "py-1",
              "font-medium",
              "text-green-700",
              "ring-1",
              "ring-inset",
              "ring-green-600/10",
            ])}
          >
            HOW IT WORKS
          </span>
          <h1 className={clsx(["text-4xl", "py-4", "font-semibold"])}>
            Simple, Easy & Fast
          </h1>
          <p className={clsx(["max-w-sm", "mx-auto"])}>
            Basically, finance represents money management and the process of
            acquiring needed funds.
          </p>
        </div>
      </div>
      <div
        className={clsx([
          "grid",
          "grid-cols-3",
          "gap-4",
          "items-center",
          "pt-10",
          "px-4",
        ])}
      >
        <Card
          title="Finish Our 2 Minute Form"
          description="Give us a brief overview of your needs so we can finde the right lender for you."
          icon={
            <BarChart4Icon className={clsx(["h-12", "w-12", "text-white"])} />
          }
        />
        <Card
          title="Match With A Lender"
          description="We'll connect you with the right lender for your situation."
          icon={
            <PieChartIcon className={clsx(["h-12", "w-12", "text-white"])} />
          }
        />
        <Card
          title="Receive Your Funds"
          description="Finish the lender's application and get your funds!"
          icon={
            <LandmarkIcon className={clsx(["h-12", "w-12", "text-white"])} />
          }
        />
      </div>
    </div>
  );
}

function Card({
  title,
  icon,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div
      className={clsx([
        "rounded-lg",
        "drop-shadow-lg",
        "p-8",
        "bg-white",
        "col-span-3",
        "sm:col-span-1",
        "h-full",
        "text-center",
      ])}
    >
      <div
        className={clsx([
          "flex",
          "sm:block",
          "space-x-4",
          "items-center",
          "sm:space-x-0",
        ])}
      >
        <div
          className={clsx([
            "rounded-full",
            "bg-green-600",
            "p-4",
            "inline-flex",
          ])}
        >
          {icon}
        </div>
        <h3 className={clsx(["py-6", "text-3xl", "font-semibold"])}>{title}</h3>
      </div>
      <p className={clsx(["p-4", "sm:p-0"])}>{description}</p>
    </div>
  );
}
