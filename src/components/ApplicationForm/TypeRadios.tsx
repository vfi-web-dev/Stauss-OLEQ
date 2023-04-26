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
    <div className={clsx(["flex", "justify-evenly", "space-x-4"])}>
      <input
        type="radio"
        {...form.register("financeType")}
        id={value}
        value={value}
        className="hidden"
      />
      <label
        className={clsx([
          "w-full",
          "border",
          "p-4",
          "rounded-2xl",
          "cursor-pointer",
          "text-center",
          "w-1/4",
          "text-lg",
          "font-medium",
          "text-gray-900",
          "focus:outline-none",
          "focus:ring-2",
          "focus:ring-offset-2",
          "focus:ring-lime-500",
          currentValue === value && "text-white",
          currentValue === value && "bg-lime-600",
          "hover:bg-lime-600",
          "hover:text-white",
          "transition-all",
          "duration-300",
        ])}
        htmlFor={value}
      >
        {label}
      </label>
    </div>
  );
};
