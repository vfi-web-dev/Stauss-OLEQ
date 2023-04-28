import type { VariantProps } from "class-variance-authority";
import React from "react";
import { type FieldError } from "react-hook-form";
import HelperText from "@/components/ui/HelperText";
import InlineIcon from "@/components/ui/InlineIcon";
import { input } from "@/components/ui/Input";
import InputLabel from "@/components/ui/InputLabel";
import { AlertCircleIcon } from "lucide-react";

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
      <div>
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
                <AlertCircleIcon aria-hidden="true" className="h-5 w-5" />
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
      </div>
    );
  }
);

TextAreaGroup.displayName = "TextAreaGroup";

export default TextAreaGroup;
