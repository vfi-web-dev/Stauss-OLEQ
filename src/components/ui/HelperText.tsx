import React from "react";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

const helperText = cva(["mt-1",  "italic"], {
  variants: {
    intent: {
      primary: ["text-slate-900"],
      danger: ["text-red-400"],
    },
    size: {
      sm: ["text-xs"],
      md: ["text-sm"],
      lg: ["text-sm"],
      xl: ["text-base"],
    },
  },
  defaultVariants: {
    intent: "primary",
    size: "md",
  },
});

export type HelperTextProps = React.HTMLAttributes<HTMLParagraphElement> &
  VariantProps<typeof helperText>;

const HelperText: React.FC<HelperTextProps> = ({
  className,
  intent,
  size,
  ...props
}) => (
  <p
    className={helperText({
      intent,
      size,
      className,
    })}
    {...props}
  />
);

export default HelperText;
