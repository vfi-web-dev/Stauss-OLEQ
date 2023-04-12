import clsx from "clsx";
import React from "react";
import { FieldError } from "react-hook-form";

const Radio = React.forwardRef<
  HTMLInputElement,
  {
    label?: string;
    name: string;
    className?: string;
    helperText?: string;
    error?: FieldError;
    value: string;
  }
>(({ name, label, value, helperText, className, error, ...rest }, ref) => {
  return (
    <>
      <div className="flex items-center">
        <input
          type={"radio"}
          name={name}
          id={value}
          value={value}
          className={clsx(
            error
              ? "h-4 w-4 border-red-300 text-red-900 focus:ring-red-500 "
              : "h-4 w-4 border-gray-300 text-neutral-600 focus:ring-neutral-500",
            className
          )}
          ref={ref}
          {...rest}
        />
        <label
          htmlFor={value}
          className="ml-3 block text-sm font-medium text-gray-700"
        >
          {label}
        </label>
      </div>
      {(error || helperText) && (
        <p
          className={clsx(
            error ? "mt-2 text-sm text-red-600" : "mt-2 text-sm text-gray-500"
          )}
          id={`${name}-description`}
        >
          {error?.message ?? helperText}
        </p>
      )}
    </>
  );
});

Radio.displayName = "Radio";

export default Radio;
