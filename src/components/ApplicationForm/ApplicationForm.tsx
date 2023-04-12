import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import InputGroup from "@/components/ui/InputGroup";
import { Button } from "@/components/Primer/Button";
import clsx from "clsx";
import TypeRadios from "@/components/ApplicationForm/TypeRadios";

const formSchema = z.object({
  companyName: z.string().min(1).max(255),
  financeType: z.any(),
  email: z.string().min(1).max(255),
  firstName: z.string().min(1).max(255),
  lastName: z.string().min(1).max(255),
  prevYearRevenue: z.number(),
  askAmount: z.number(),
  useOfFunds: z.string().min(1).max(1000),
  termLength: z.number(),
  timelineMonths: z.number(),
  financialStatements: z.string().min(1).max(255),
  amountRaised: z.number(),
  ownerInvested: z.number(),
  currentCash: z.number(),
  callTime: z.date(),
});

export type FormSchema = z.infer<typeof formSchema>;

const ApplicationForm = () => {
  const form = useForm<FormSchema>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      financeType: "ventureLeasing",
    },
  });

  const errors = form.formState.errors;

  const onSubmit = (data: FormSchema) => {
    console.log(data);
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <TypeRadios form={form} />
      <InputGroup
        error={errors?.companyName}
        label="Company Name"
        placeholder="Company Name"
        {...form.register("companyName")}
      />
      <InputGroup
        error={errors?.firstName}
        label="First Name"
        placeholder="First Name"
        {...form.register("firstName")}
      />
      <InputGroup
        error={errors?.lastName}
        label="Last Name"
        placeholder="Last Name"
        {...form.register("lastName")}
      />
      <InputGroup
        error={errors?.email}
        label="Email"
        placeholder="Email"
        {...form.register("email")}
      />
      <InputGroup
        error={errors?.prevYearRevenue}
        label="Previous Year's Revenue"
        placeholder="Previous Year's Revenue"
        {...form.register("prevYearRevenue")}
      />
      <InputGroup
        error={errors?.askAmount}
        label="Ask Amount"
        placeholder="Ask Amount"
        {...form.register("askAmount")}
      />
      <InputGroup
        error={errors?.useOfFunds}
        label="Use of Funds"
        placeholder="Use of Funds"
        {...form.register("useOfFunds")}
      />
      <InputGroup
        error={errors?.termLength}
        label="Term Length"
        placeholder="Term Length"
        {...form.register("termLength")}
      />
      <InputGroup
        error={errors?.timelineMonths}
        label="When do you need the funds?"
        placeholder="6 months"
        {...form.register("timelineMonths")}
      />
      <InputGroup
        error={errors?.financialStatements}
        label="What type of financial statements can you provide?"
        placeholder="Audited"
        {...form.register("financialStatements")}
      />
      <InputGroup
        error={errors?.amountRaised}
        label="How much have you raised to date?"
        placeholder="$10,000,000"
        {...form.register("amountRaised")}
      />
      <InputGroup
        error={errors?.ownerInvested}
        label="How much have you invested in the company?"
        placeholder="$10,000,000"
        {...form.register("ownerInvested")}
      />
      <InputGroup
        error={errors?.currentCash}
        label="How much cash do you have on hand?"
        placeholder="$10,000,000"
        {...form.register("currentCash")}
      />
      <InputGroup
        error={errors?.callTime}
        label="When do you have time to discuss your financing needs?"
        placeholder="Tomorrow at 2pm"
        {...form.register("callTime")}
      />
      <div className={clsx(["pt-3"])}>
        <Button color="blue">Submit</Button>
      </div>
    </form>
  );
};

export default ApplicationForm;
