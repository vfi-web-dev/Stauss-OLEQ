
import type { VariantProps } from "cva";
import React from "react";
import { ExclamationCircleIcon } from "@heroicons/react/20/solid";
import { FieldError } from "react-hook-form";
import HelperText from "@/ui/HelperText";
import InlineIcon from "@/ui/InlineIcon";
import { input } from "@/ui/Input";
import InputLabel from "@/ui/InputLabel";

type TBase = React.DetailedHTMLProps<
  React.InputHTMLAttributes<HTMLTextAreaElement>,
  HTMLTextAreaElement
>;

export type InputProps = {
  id: string;
  name: string;
  label: string;
  className?: string;
} & React.DetailedHTMLProps<
  React.InputHTMLAttributes<HTMLTextAreaElement>,
  HTMLTextAreaElement
>;

type TExtraProps = {
  label?: string;
  helperText?: string;
  error?: FieldError;
  rows?: number;
  inlineLeadingAddOn?: React.ReactNode;
  inlineTrailingAddOn?: React.ReactNode;
  disabled?: boolean;
};

type TInputProps = TBase & TExtraProps & VariantProps<typeof input>;

const TextAreaGroup = React.forwardRef<HTMLTextAreaElement, TInputProps>(
  (
    {
      name,
      label,
      helperText,
      className,
      error,
      inlineLeadingAddOn,
      inlineTrailingAddOn,
      intent,
      ...rest
    },
    ref
  ) => {

    return (
      <>
        <InputLabel htmlFor={name}>{label}</InputLabel>
        <div className="relative mt-1 rounded-md shadow-sm">
          {inlineLeadingAddOn && (
            <InlineIcon
              location={"left"}
              intent={Boolean(error) ? "danger" : "primary"}
            >
              {inlineLeadingAddOn}
            </InlineIcon>
          )}
          <textarea
            aria-label={label}
            type={rest.type ?? "text"}
            className={input({
              className,
              intent: Boolean(error) ? "danger" : intent,
              hasLeftAddon: Boolean(inlineLeadingAddOn),
              hasRightAddon: Boolean(error || inlineTrailingAddOn),
            })}
            {...rest}
            name={name}
            ref={ref}
          />

          {(error || inlineTrailingAddOn) && (
            <InlineIcon intent={error ? "danger" : "primary"}>
              {error ? (
                <ExclamationCircleIcon aria-hidden="true" className="h-5 w-5" />
              ) : (
                inlineTrailingAddOn
              )}
            </InlineIcon>
          )}
        </div>
        {(error || helperText) && (
          <HelperText intent={error ? "danger" : "primary"}>
            {error?.message ?? helperText}
          </HelperText>
        )}
      </>
    );
  }
);

TextAreaGroup.displayName = "TextAreaGroup";

export default TextAreaGroup;
