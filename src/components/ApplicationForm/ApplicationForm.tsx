import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import InputGroup from "@/components/ui/InputGroup";
import clsx from "clsx";
import TypeRadios from "@/components/ApplicationForm/TypeRadios";
import { Slider } from "@/components/ui/Slider";
import { api } from "@/utils/api";
import { toast } from "react-toastify";
import { Button } from "@/components/ui/Button";
import TextAreaGroup from "@/components/ui/TextAreaGroup";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/Select";
import HelperText from "../ui/HelperText";
import React from "react";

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
  // callTime: z.string(),
});

export type FormSchema = z.infer<typeof formSchema>;

const ApplicationForm = ({ setSubmitted }: {
  setSubmitted: (val: boolean) => void;
}) => {
  const form = useForm<FormSchema>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      prevYearRevenue: [0],
      askAmount: [10_000_000],
      termLength: [36],
      timelineMonths: [6],
      amountRaised: [0],
      ownerInvested: [0],
      currentCash: [0],
      // callTime: new Date().toISOString().slice(0, 10),
    },
  });

  React.useEffect(() => {
    switch (form.watch("financeType")) {
      case "middleMarket":
        form.setValue("prevYearRevenue", [10_000_000]);
        break;
      case "upperMiddleMarket":
        form.setValue("prevYearRevenue", [50_000_000]);
        break;
      case "largeTicket":
        form.setValue("prevYearRevenue", [100_000_000]);
        break;
      default:
        form.setValue("prevYearRevenue", [0]);
        break;
    }
  }, [form.watch("financeType")]);

  const errors = form.formState.errors;

  const createM = api.deals.create.useMutation({
    onSuccess: () => {
      toast.success("Application Submitted! We'll be in touch soon.");
      setSubmitted(true);
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  const onSubmit = (data: FormSchema) => {
    createM.mutate({
      companyName: data.companyName,
      financeType: data.financeType,
      email: data.email,
      firstName: data.firstName,
      lastName: data.lastName,
      prevYearRevenue: data.prevYearRevenue[0] ?? 0,
      askAmount: data.askAmount[0] ?? 0,
      useOfFunds: data.useOfFunds,
      termLength: data.termLength[0] ?? 0,
      timelineMonths: data.timelineMonths[0] ?? 0,
      financialStatements: data.financialStatements,
      amountRaised: data.amountRaised[0] ?? 0,
      ownerInvested: data.ownerInvested[0] ?? 0,
      currentCash: data.currentCash[0] ?? 0,
      // callTime: data.callTime,
    });
  };

  const typeSelected = form.watch("financeType");
  const personalInfo = !!form.watch("companyName") &&
    !!form.watch("firstName") &&
    !!form.watch("lastName") &&
    !!form.watch("email");

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className={clsx([""])}>
      <h2
        className={clsx(["text-2xl", "font-semibold", "pb-2", "text-center"])}
      >
        What kind of financing are you looking for?
      </h2>
      <TypeRadios form={form} />
      {typeSelected && (
        <div className={clsx([])}>
          <div className={clsx(["grid", "grid-cols-2", "gap-4"])}>
            <h3 className={clsx(["text-2xl", "font-semibold"])}>
              Personal Information
            </h3>
            <div className={clsx(["col-span-2"])}>
              <InputGroup
                error={errors?.companyName}
                label="Company Name"
                placeholder="Company Name"
                {...form.register("companyName")}
              />
            </div>
            <div className={clsx(["col-span-2"])}>
              <InputGroup
                error={errors?.firstName}
                label="First Name"
                placeholder="First Name"
                {...form.register("firstName")}
              />
            </div>
            <div className={clsx(["col-span-2"])}>
              <InputGroup
                error={errors?.lastName}
                label="Last Name"
                placeholder="Last Name"
                {...form.register("lastName")}
              />
            </div>
            <div className={clsx(["col-span-2"])}>
              <InputGroup
                error={errors?.email}
                label="Email"
                placeholder="Email"
                {...form.register("email")}
              />
            </div>
            {personalInfo && (
              <>
                <h3
                  className={clsx([
                    "text-2xl",
                    "font-semibold",
                    "col-span-2",
                    "pt-6",
                  ])}
                >
                  Financial Information
                </h3>
                <div className={clsx(["pb-6", "col-span-2", "sm:col-span-1"])}>
                  <label
                    htmlFor="prevYearRevenue"
                    className="block pb-3 text-sm font-medium text-gray-700"
                  >
                    Previous Year Revenue:{" "}
                    <span className={clsx([""])}>
                      $
                      {(form.watch("prevYearRevenue")[0] ?? 0).toLocaleString()}
                    </span>
                  </label>
                  <Controller
                    control={form.control}
                    name="prevYearRevenue"
                    render={({ field: { onChange, value } }) => {
                      let max = 10_000_000;
                      let min = 0;
                      let inc = 250_000;
                      switch (form.watch("financeType")) {
                        case "middleMarket":
                          max = 50_000_000;
                          min = 10_000_000;
                          inc = 1_000_000;
                          break;
                        case "upperMiddleMarket":
                          max = 100_000_000;
                          min = 50_000_000;
                          inc = 2_500_000;
                          break;
                        case "largeTicket":
                          max = 2_500_000_000;
                          min = 100_000_000;
                          inc = 10_000_000;
                          break;
                        default:
                          break;
                      }

                      return (
                        <Slider
                          min={min}
                          max={max}
                          step={inc}
                          onValueChange={onChange}
                          value={value}
                        />
                      );
                    }}
                  />
                </div>
                <div className={clsx(["pb-6", "col-span-2", "sm:col-span-1"])}>
                  <label
                    htmlFor="askAmount"
                    className="block pb-3 text-sm font-medium text-gray-700"
                  >
                    Ask Amount: $
                    {(form.getValues()?.askAmount[0] ?? 0).toLocaleString()}
                    {" "}
                    {(form.getValues()?.askAmount[0] ?? 0) === 250_000_000 &&
                      "+"}
                  </label>
                  <Controller
                    control={form.control}
                    name="askAmount"
                    render={({ field: { onChange, value } }) => {
                      return (
                        <Slider
                          min={250_000}
                          max={(form.getValues()?.askAmount[0] ?? 0) >
                              50_000_000
                            ? 250_000_000
                            : 55_000_000}
                          step={250_000}
                          onValueChange={onChange}
                          value={value}
                        />
                      );
                    }}
                  />
                </div>

                <div className={clsx(["pb-6", "col-span-2", "sm:col-span-1"])}>
                  <label
                    htmlFor="termLength"
                    className="block pb-3 text-sm font-medium text-gray-700"
                  >
                    Term Length: {form.getValues()?.termLength[0] ?? 0} Months
                  </label>
                  <Controller
                    control={form.control}
                    name="termLength"
                    render={({ field: { onChange, value } }) => (
                      <Slider
                        min={0}
                        max={84}
                        step={6}
                        onValueChange={onChange}
                        value={value}
                      />
                    )}
                  />
                </div>
                <div className={clsx(["pb-6", "col-span-2", "sm:col-span-1"])}>
                  <label
                    htmlFor="timelineMonths"
                    className="block pb-3 text-sm font-medium text-gray-700"
                  >
                    Time Line: {form.getValues()?.timelineMonths[0] ?? 0} Months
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
                  <div className={clsx(["pt-2"])}>
                    <HelperText>
                      When do you need the funds available by?
                    </HelperText>
                  </div>
                </div>

                {form.getValues()?.financeType === "ventureLeasing" && (
                  <>
                    <div
                      className={clsx(["pb-6", "col-span-2", "sm:col-span-1"])}
                    >
                      <label
                        htmlFor="amountRaised"
                        className="block pb-3 text-sm font-medium text-gray-700"
                      >
                        Amount Raised: $
                        {(
                          form.getValues()?.amountRaised[0] ?? 0
                        ).toLocaleString()}{" "}
                        {form.getValues()?.amountRaised[0] === 10_000_000 &&
                          "+"}
                      </label>
                      <Controller
                        control={form.control}
                        name="amountRaised"
                        render={({ field: { onChange, value } }) => (
                          <Slider
                            min={0}
                            max={10_000_000}
                            step={250_000}
                            onValueChange={onChange}
                            value={value}
                          />
                        )}
                      />
                    </div>
                    <div
                      className={clsx(["pb-6", "col-span-2", "sm:col-span-1"])}
                    >
                      <label
                        htmlFor="ownerInvested"
                        className="block pb-3 text-sm font-medium text-gray-700"
                      >
                        Personal Investment: $
                        {(
                          form.getValues()?.ownerInvested[0] ?? 0
                        ).toLocaleString()}{" "}
                        {form.getValues()?.ownerInvested[0] === 10_000_000 &&
                          "+"}
                      </label>
                      <Controller
                        control={form.control}
                        name="ownerInvested"
                        render={({ field: { onChange, value } }) => (
                          <Slider
                            min={0}
                            max={10_000_000}
                            step={250_000}
                            onValueChange={onChange}
                            value={value}
                          />
                        )}
                      />
                    </div>

                    <div
                      className={clsx(["pb-6", "col-span-2", "sm:col-span-1"])}
                    >
                      <label
                        htmlFor="currentCash"
                        className="block pb-3 text-sm font-medium text-gray-700"
                      >
                        Current Cash: $
                        {(
                          form.getValues()?.currentCash[0] ?? 0
                        ).toLocaleString()}{" "}
                        {form.getValues()?.currentCash[0] === 10_000_000 && "+"}
                      </label>
                      <Controller
                        control={form.control}
                        name="currentCash"
                        render={({ field: { onChange, value } }) => (
                          <Slider
                            min={0}
                            max={10_000_000}
                            step={250_000}
                            onValueChange={onChange}
                            value={value}
                          />
                        )}
                      />
                    </div>
                    <div></div>
                  </>
                )}
                <div className={clsx(["pb-6", "col-span-2", "sm:col-span-1"])}>
                  <TextAreaGroup
                    error={errors?.useOfFunds}
                    label="Use of Funds"
                    placeholder="Use of Funds"
                    helperText="Please describe how you plan to use the funds."
                    {...form.register("useOfFunds")}
                  />
                </div>

                <div className={clsx(["pb-6", "col-span-2", "sm:col-span-1"])}>
                  <label
                    htmlFor="financialStatements"
                    className="block pb-3 text-sm font-medium text-gray-700"
                  >
                    What kind of financial statements can you provide?
                  </label>
                  <Controller
                    control={form.control}
                    name={"financialStatements"}
                    render={({ field: { onChange, value } }) => (
                      <Select value={value} onValueChange={onChange}>
                        <SelectTrigger>
                          <SelectValue placeholder="" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Audited">Audited</SelectItem>
                          <SelectItem value="Reviewed">Reviewed</SelectItem>
                          <SelectItem value="Internal">
                            Internally Prepared with Tax Return
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  />
                </div>
                {
                  /* <InputGroup
                  error={errors?.callTime}
                  label="When do you have time to discuss your financing needs?"
                  placeholder="Tomorrow at 2pm"
                  type="date"
                  {...form.register("callTime")}
                /> */
                }

                <div className={clsx(["pt-6", "text-center", "col-span-2"])}>
                  <Button color="blue" size={"lg"}>
                    Submit
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </form>
  );
};

export default ApplicationForm;
