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
        description="Equipment Only (<3 Years in Business)"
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
            currentValue === value
              ? "border-2 border-sky-500 bg-sky-100"
              : "border-gray-300 bg-white",
            "focus:border-sky-600 focus:ring-2 focus:ring-sky-600",
            "relative block cursor-pointer rounded-lg border  px-6 py-4 shadow-sm focus:outline-none sm:flex sm:justify-between",
          ])}
          htmlFor={value}
        >
          <>
            <span className="flex items-center">
              <span className="flex flex-col text-sm">
                <span className="text-lg font-medium text-gray-900">
                  {label}
                </span>
                <span className="pt-2 italic text-gray-500">
                  <span className="block sm:inline">{description}</span>
                </span>
              </span>
            </span>
            <span
              className={clsx(
                "focus:border",
                "border-2",
                currentValue === value
                  ? "border-indigo-600"
                  : "border-transparent",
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
