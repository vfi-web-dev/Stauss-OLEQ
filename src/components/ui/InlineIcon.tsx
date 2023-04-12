import React from "react";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

const inlineIcon = cva(
  ["pointer-events-none", "absolute", "inset-y-0", "flex", "items-center"],
  {
    variants: {
      location: {
        left: ["left-0", "pl-3"],
        right: ["right-0", "pr-3"],
      },
      intent: {
        primary: ["text-neutral-400"],
        danger: ["text-red-400"],
      },
    },
    defaultVariants: {
      intent: "primary",
      location: "right",
    },
  }
);

export type InlineIconProps = React.HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof inlineIcon>;

const InlineIcon: React.FC<InlineIconProps> = ({
  className,
  intent,
  location,
  ...props
}) => {

  
 return (
  <div
    className={inlineIcon({
      intent,
      className,
      location
    })}
    {...props}
  />
)};

export default InlineIcon;
