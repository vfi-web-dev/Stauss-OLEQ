import React from "react";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

const inputLabel = cva(["mb-1", "text-sm font-medium",], {
  variants: {
    intent: {
      primary: ["text-slate-200"],
      danger: ["text-red-600"],
    },
    size: {
      sm: ["text-xs"],
      md: ["text-sm"],
      lg: ["text-base"],
      xl: ["text-lg"],
    },
  },
  defaultVariants: {
    intent: "primary",
    size: "md",
  },
});

export type InputLabelProps = React.HTMLProps<HTMLLabelElement> &
  VariantProps<typeof inputLabel>;

const InputLabel: React.FC<InputLabelProps> = ({
  className,
  intent,
  size,
  ...props
}) => (
  <label
    className={inputLabel({
      intent,
      size,
      className,
    })}
    {...props}
  />
);

export default InputLabel;
