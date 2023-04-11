import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";
import * as React from "react";

const loaderWrapper = cva(["flex", "h-full", "w-full"], {
  variants: {
    align: {
      start: ["items-start"],
      center: ["items-center"],
      end: ["items-end"],
    },
    justify: {
      start: ["justify-start"],
      center: ["justify-center"],
      end: ["justify-end"],
    },
    padding: {
      xs: ["p-0"],
      sm: ["p-1"],
      md: ["p-4"],
      lg: ["p-8"],
      xl: ["p-12"],
    },
  },
  defaultVariants: {
    padding: "xl",
    justify: "center",
    align: "start",
  },
});

const loaderIcon = cva([], {
  defaultVariants: {
    size: "xl",
  },
  variants: {
    size: {
      xs: ["h-4", "w-4"],
      sm: ["h-6", "w-6"],
      md: ["h-8", "w-8"],
      lg: ["h-10", "w-10"],
      xl: ["h-12", "w-12"],
    },
  },
});

type LoaderCVA = VariantProps<typeof loaderWrapper> &
  VariantProps<typeof loaderIcon>;

const Loader = (
  props: LoaderCVA & {
    className?: string;
  }
) => {
  return (
    <div
      data-testid="loader"
      className={loaderWrapper({
        padding: props.padding,
        justify: props.justify,
        align: props.align,
        className: props.className,
      })}
    >
      <div aria-label="Loading..." role="status">
        <svg
          className={loaderIcon({
            size: props.size,
            className: "animate-spin-slow",
          })}
          viewBox="0 0 256 256"
        >
          <line
            x1="128"
            y1="32"
            x2="128"
            y2="64"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="24"
            className="stroke-blue-500"
          ></line>
          <line
            x1="195.9"
            y1="60.1"
            x2="173.3"
            y2="82.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="24"
            className="stroke-blue-500"
          ></line>
          <line
            x1="224"
            y1="128"
            x2="192"
            y2="128"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="24"
            className="stroke-blue-500"
          ></line>
          <line
            x1="195.9"
            y1="195.9"
            x2="173.3"
            y2="173.3"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="24"
            className="stroke-blue-500"
          ></line>
          <line
            x1="128"
            y1="224"
            x2="128"
            y2="192"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="24"
            className="stroke-blue-500"
          ></line>
          <line
            x1="60.1"
            y1="195.9"
            x2="82.7"
            y2="173.3"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="24"
            className="stroke-blue-500"
          ></line>
          <line
            x1="32"
            y1="128"
            x2="64"
            y2="128"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="24"
            className="stroke-blue-500"
          ></line>
          <line
            x1="60.1"
            y1="60.1"
            x2="82.7"
            y2="82.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="24"
            className="stroke-blue-500"
          ></line>
        </svg>
      </div>
    </div>
  );
};

export default Loader;
