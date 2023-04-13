import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, Controller } from "react-hook-form";
import InputGroup from "@/components/ui/InputGroup";
import { Button } from "@/components/Primer/Button";
import clsx from "clsx";
import TypeRadios from "@/components/ApplicationForm/TypeRadios";
import { Slider } from "@/components/ui/Slider";

const formSchema = z.object({
  companyName: z.string().min(1).max(255),
  financeType: z.any(),
  email: z.string().email(),
  firstName: z.string().min(1).max(255),
  lastName: z.string().min(1).max(255),
  prevYearRevenue: z.array(z.number()),
  askAmount: z.array(z.number()),
  useOfFunds: z.string().min(1).max(1000),
  termLength: z.array(z.number()),
  timelineMonths: z.array(z.number()),
  financialStatements: z.string().min(1).max(255),
  amountRaised: z.array(z.number()),
  ownerInvested: z.array(z.number()),
  currentCash: z.array(z.number()),
  callTime: z.string(),
});

export type FormSchema = z.infer<typeof formSchema>;

const ApplicationForm = () => {
  const form = useForm<FormSchema>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      companyName: "Company Name",
      firstName: "First Name",
      lastName: "Last Name",
      email: "email@gmail.test.com",
      useOfFunds: "Get rich",
      financialStatements: "Audited Financial Statements",
      financeType: "ventureLeasing",
      prevYearRevenue: [50_000],
      askAmount: [500_000],
      termLength: [36],
      timelineMonths: [6],
      amountRaised: [100_000],
      ownerInvested: [100_000],
      currentCash: [75_000],
      callTime: "2024-01-01",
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

      <div className={clsx(["py-6"])}>
        <label
          htmlFor="prevYearRevenue"
          className="block text-sm font-medium text-gray-700"
        >
          Previous Year Revenue
        </label>
        <Controller
          control={form.control}
          name="prevYearRevenue"
          render={({ field: { onChange, value } }) => (
            <Slider
              min={0}
              max={10_000_000}
              step={50_000}
              onValueChange={onChange}
              value={value}
            />
          )}
        />
      </div>
      <div className={clsx(["py-6"])}>
        <label
          htmlFor="askAmount"
          className="block text-sm font-medium text-gray-700"
        >
          Ask Amount
        </label>
        <Controller
          control={form.control}
          name="askAmount"
          render={({ field: { onChange, value } }) => (
            <Slider
              min={0}
              max={10_000_000}
              step={50_000}
              onValueChange={onChange}
              value={value}
            />
          )}
        />
      </div>
      <InputGroup
        error={errors?.useOfFunds}
        label="Use of Funds"
        placeholder="Use of Funds"
        {...form.register("useOfFunds")}
      />
      <div className={clsx(["py-6"])}>
        <label
          htmlFor="termLength"
          className="block text-sm font-medium text-gray-700"
        >
          Term Length
        </label>
        <Controller
          control={form.control}
          name="termLength"
          render={({ field: { onChange, value } }) => (
            <Slider
              min={0}
              max={10_000_000}
              step={50_000}
              onValueChange={onChange}
              value={value}
            />
          )}
        />
      </div>
      <div className={clsx(["py-6"])}>
        <label
          htmlFor="timelineMonths"
          className="block text-sm font-medium text-gray-700"
        >
          Time Line
        </label>
        <Controller
          control={form.control}
          name="timelineMonths"
          render={({ field: { onChange, value } }) => (
            <Slider
              min={0}
              max={12}
              step={1}
              onValueChange={onChange}
              value={value}
            />
          )}
        />
      </div>
      <InputGroup
        error={errors?.financialStatements}
        label="What type of financial statements can you provide?"
        placeholder="Audited"
        {...form.register("financialStatements")}
      />
      <div className={clsx(["py-6"])}>
        <label
          htmlFor="amountRaised"
          className="block text-sm font-medium text-gray-700"
        >
          Amount Raised
        </label>
        <Controller
          control={form.control}
          name="amountRaised"
          render={({ field: { onChange, value } }) => (
            <Slider
              min={0}
              max={10_000_000}
              step={1}
              onValueChange={onChange}
              value={value}
            />
          )}
        />
      </div>
      <div className={clsx(["py-6"])}>
        <label
          htmlFor="ownerInvested"
          className="block text-sm font-medium text-gray-700"
        >
          How much have you invested in the company?
        </label>
        <Controller
          control={form.control}
          name="ownerInvested"
          render={({ field: { onChange, value } }) => (
            <Slider
              min={0}
              max={10_000_000}
              step={1}
              onValueChange={onChange}
              value={value}
            />
          )}
        />
      </div>
      <div className={clsx(["py-6"])}>
        <label
          htmlFor="currentCash"
          className="block text-sm font-medium text-gray-700"
        >
          Current Cash
        </label>
        <Controller
          control={form.control}
          name="currentCash"
          render={({ field: { onChange, value } }) => (
            <Slider
              min={0}
              max={10_000_000}
              step={1}
              onValueChange={onChange}
              value={value}
            />
          )}
        />
      </div>
      <InputGroup
        error={errors?.callTime}
        label="When do you have time to discuss your financing needs?"
        placeholder="Tomorrow at 2pm"
        type="date"
        {...form.register("callTime")}
      />
      <div className={clsx(["pt-3"])}>
        <Button color="blue">Submit</Button>
      </div>
    </form>
  );
};

export default ApplicationForm;
