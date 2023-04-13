import { FormSchema } from "@/components/ApplicationForm/ApplicationForm";
import clsx from "clsx";
import { UseFormReturn } from "react-hook-form";

const TypeRadios = ({ form }: { form: UseFormReturn<FormSchema, any> }) => {
  return (
    <div className={clsx(["flex", "justify-between", "pb-6"])}>
      <RadioOption
        form={form}
        value={"ventureLeasing"}
        label={"Venture Leasing"}
      />
      <RadioOption form={form} value={"middleMarket"} label={"Middle Market"} />
      <RadioOption
        form={form}
        value={"upperMiddleMarket"}
        label={"Upper Middle Market"}
      />
      <RadioOption form={form} value={"largeTicket"} label={"Large Ticket"} />
    </div>
  );
};

export default TypeRadios;

const RadioOption = ({
  form,
  value,
  label,
}: {
  form: UseFormReturn<FormSchema, any>;
  value: string;
  label: string;
}) => {
  const currentValue = form.watch().financeType;
  return (
    <div className={clsx([""])}>
      <input
        type="radio"
        {...form.register("financeType")}
        id={value}
        value={value}
        className="hidden"
      />
      <label
        className={clsx([
          "border",
          "p-4",
          "rounded-md",
          "cursor-pointer",
          "text-center",
          "w-1/4",
          "text-sm",
          "font-medium",
          "text-gray-900",
          "bg-white",
          "hover:bg-gray-50",
          "focus:outline-none",
          "focus:ring-2",
          "focus:ring-offset-2",
          "focus:ring-indigo-500",
          currentValue === value && "border-indigo-500",
        ])}
        htmlFor={value}
      >
        {label}
      </label>
    </div>
  );
};
