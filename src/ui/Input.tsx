import React from "react";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

export const input = cva(
  ["block", "w-full", "rounded-md", "shadow-sm", "sm:text-sm"],
  {
    variants: {
      intent: {
        primary: [
          "border-slate-600",
          "text-slate-50",
          "bg-slate-700",
          "focus:border-neutral-500",
          "focus:ring-neutral-500",
        ],
        danger: [
          "border-red-300",
          "text-red-400",
          "bg-slate-700",
          "placeholder-red-300",
          "focus:border-red-500",
          "focus:outline-none",
          "focus:ring-red-500",
        ],
      },
      hasLeftAddon: {
        true: ["pl-7"],
      },
      hasRightAddon: {
        true: ["pr-7"],
      },
    },
    defaultVariants: {
      intent: "primary",
    },
  }
);

export type InputProps = React.DetailedHTMLProps<
  React.InputHTMLAttributes<HTMLInputElement>,
  HTMLInputElement
> &
  VariantProps<typeof input>;

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, intent, hasLeftAddon, hasRightAddon, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={input({
          className,
          intent,
          hasLeftAddon,
          hasRightAddon,
        })}
        {...props}
      />
    );
  }
);


Input.displayName = "Input";
export default Input;
