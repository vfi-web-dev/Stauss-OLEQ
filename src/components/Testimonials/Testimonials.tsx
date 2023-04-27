import React from "react";
import clsx from "clsx";
import { StarIcon } from "lucide-react";

export default function Testimonials() {
  return (
    <div className={clsx(["bg-teal-50"])}>
      <div
        id="testimonials"
        className={clsx(["py-12", "max-w-3xl", "mx-auto", "px-4"])}
      >
        <div className={clsx(["text-center"])}>
          <div className={clsx(["py-4"])}>
            <span className="inline-flex items-center rounded-full bg-sky-50 px-4 py-1 font-medium text-sky-700 ring-1 ring-inset ring-sky-600/10">
              TESTIMONIALS
            </span>
            <h1 className={clsx(["text-4xl", "py-4", "font-semibold"])}>
              Stories from Our Customers
            </h1>
            <p className={clsx(["max-w-sm", "mx-auto"])}>
              Basically, finance represents money management and the process of
              acquiring needed funds.
            </p>
          </div>
        </div>
        <div className={clsx(["grid", "grid-cols-3", "gap-4"])}>
          <Card
            author={"Jordan Ntolo"}
            quote="A bank is a great place to get money."
          />
          <Card
            author={"Jordan Ntolo"}
            quote="A bank is a great place to get money."
          />
          <Card
            author={"Jordan Ntolo"}
            quote="A bank is a great place to get money."
          />
          <Card
            author={"Jordan Ntolo"}
            quote="A bank is a great place to get money."
          />
          <Card
            author={"Jordan Ntolo"}
            quote="A bank is a great place to get money."
          />
          <Card
            author={"Jordan Ntolo"}
            quote="A bank is a great place to get money."
          />
        </div>
      </div>
    </div>
  );
}

function Card({ author, quote }: { author: string; quote: string }) {
  return (
    <div
      className={clsx([
        "bg-white",
        "p-6",
        "rounded-lg",
        "col-span-3",
        "sm:col-span-1",
      ])}
    >
      <div className={clsx(["flex", "py-3"])}>
        <StarIcon
          className={clsx(["text-yellow-500", "fill-yellow-500", "h-4", "w-4"])}
        />
        <StarIcon
          className={clsx(["text-yellow-500", "fill-yellow-500", "h-4", "w-4"])}
        />
        <StarIcon
          className={clsx(["text-yellow-500", "fill-yellow-500", "h-4", "w-4"])}
        />
        <StarIcon
          className={clsx(["text-yellow-500", "fill-yellow-500", "h-4", "w-4"])}
        />
        <StarIcon
          className={clsx(["text-yellow-500", "fill-yellow-500", "h-4", "w-4"])}
        />
      </div>
      <p className={clsx(["text-sm"])}>{quote}</p>
      <h4 className={clsx(["py-4", "text-lg", "font-semibold", "text-right"])}>
        - {author}
      </h4>
    </div>
  );
}
