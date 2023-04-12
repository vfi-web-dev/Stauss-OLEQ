
import React from "react";
import type { VariantProps } from "class-variance-authority";
import { input } from "@/components/ui/Input";


export type InputProps = React.DetailedHTMLProps<
  React.InputHTMLAttributes<HTMLTextAreaElement>,
  HTMLTextAreaElement
> &
  VariantProps<typeof input>;

const Input = React.forwardRef<HTMLTextAreaElement, InputProps>(
  ({ className, intent, hasLeftAddon, hasRightAddon, ...props }, ref) => {
    return (
      <textarea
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
