import { FormSchema } from "@/components/ApplicationForm/ApplicationForm";
import clsx from "clsx";
import { UseFormReturn } from "react-hook-form";

const TypeRadios = ({ form }: { form: UseFormReturn<FormSchema, any> }) => {
  return (
    <div className={clsx(["pb-6"])}>
      <RadioOption
        form={form}
        value={"ventureLeasing"}
        label={"Venture Leasing"}
        description="Equipment Only (< 3 Years in Business)"
      />
      <RadioOption
        form={form}
        value={"middleMarket"}
        label={"Lower-Middle Market"}
        description="$10M+ in Revenue"
      />
      <RadioOption
        form={form}
        value={"upperMiddleMarket"}
        label={"Middle Market"}
        description="$50M+ in Revenue"
      />
      <RadioOption
        form={form}
        value={"largeTicket"}
        label={"Upper-Middle Market"}
        description="$500M+ in Revenue"
      />
    </div>
  );
};

export default TypeRadios;

const RadioOption = ({
  form,
  value,
  label,
  description,
}: {
  form: UseFormReturn<FormSchema, any>;
  value: string;
  label: string;
  description: string;
}) => {
  const currentValue = form.watch().financeType;
  return (
    <>
      <div className={clsx(["py-2", "w-full"])}>
        <input
          type="radio"
          {...form.register("financeType")}
          id={value}
          value={value}
          className="hidden"
        />
        <label
          className={clsx([
            currentValue === value &&
            "border-2 border-sky-600 bg-gray-900",
            "border",
            "relative",
            "cursor-pointer",
            "rounded-sm",
            "px-6",
            "py-2",
            "sm:py-4",
            "shadow-sm",
            "flex",
            "flex-col",
            "sm:flex-row",
            "focus:outline-none",
            "sm:justify-between",
            "sm:items-center",
          ])}
          htmlFor={value}
        >
          <>
            <span className="text-2xl font-medium flex-1 block">
              {label}
            </span>
            <span className="italic text-gray-400 text-left sm:text-right block">
              {description}
            </span>
            <span
              className={clsx(
                "focus:border",
                "pointer-events-none absolute -inset-px rounded-lg",
              )}
              aria-hidden="true"
            />
          </>
        </label>
      </div>
    </>
  );
};
