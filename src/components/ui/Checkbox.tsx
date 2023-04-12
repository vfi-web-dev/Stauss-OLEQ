import HelperText from "@/components/ui/HelperText";
import InputLabel from "@/components/ui/InputLabel";
import type { VariantProps } from "class-variance-authority";
import { cva } from "class-variance-authority";
import React from "react";
import { type FieldError } from "react-hook-form";

const checkbox = cva(["rounded"], {
  variants: {
    size: {
      sm: ["h-3", "w-3"],
      md: ["h-4", "w-4"],
      lg: ["h-6", "w-6"],
      xl: ["h-8", "w-8"],
    },
    intent: {
      primary: [
        "text-neutral-600",
        "border-neutral-300",
        "focus:ring-neutral-500",
      ],
      danger: ["text-red-800", "border-red-300", "focus:ring-red-500"],
    },
  },
  compoundVariants: [],
  defaultVariants: {
    size: "md",
    intent: "primary",
  },
});

const Checkbox = React.forwardRef<
  HTMLInputElement,
  {
    label?: string | React.ReactNode;
    name: string;
    className?: string;
    helperText?: string;
    placeholder?: string;
    error?: FieldError;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onClick?: (e: React.MouseEvent<HTMLInputElement>) => void;
    checked?: boolean;
    disabled?: boolean;
    labelClassName?: string;
  } & VariantProps<typeof checkbox>
>(
  (
    {
      name,
      size,
      intent,
      label,
      helperText,
      className,
      error,
      onChange,
      checked,
      disabled,
      labelClassName,
      ...rest
    },
    ref
  ) => {
    return (
      <>
        <div className="relative flex items-center">
          <div className="flex h-5 items-center">
            <input
              type={"checkbox"}
              name={name}
              id={name}
              disabled={disabled}
              className={checkbox({
                size,
                intent,
                className,
              })}
              ref={ref}
              onChange={onChange ? (e) => onChange(e) : () => null}
              checked={checked}
              {...rest}
            />
          </div>

          {label && (
            <div className="ml-3">
              <InputLabel className={labelClassName} htmlFor={name}>
                {label}
              </InputLabel>
            </div>
          )}
        </div>
        {(error || helperText) && (
          <HelperText id={`${name}-description`}>
            {error?.message ?? helperText}
          </HelperText>
        )}
      </>
    );
  }
);

Checkbox.displayName = "Checkbox";

export default Checkbox;
