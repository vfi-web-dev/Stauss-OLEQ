import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import clsx from "clsx";
import TypeRadios from "@/components/ApplicationForm/TypeRadios";
import { Slider } from "@/components/newUi/slider";
import { api } from "@/utils/api";
import { toast } from "react-toastify";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/newUi/select";
import React from "react";
import { Button } from "@/components/newUi/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/Form/Form";
import { Input } from "@/components/newUi/input";
import { Textarea } from "@/components/newUi/textarea";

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
  referral: z.string().optional(),
});

export type FormSchema = z.infer<typeof formSchema>;

const ApplicationForm = ({
  setSubmitted,
}: {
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
      lastName: "",
      firstName: "",
      email: "",
      useOfFunds: "",
      companyName: "",
      financialStatements: "",
      referral: "",
    },
  });

  React.useEffect(() => {
    const financeType = form.watch("financeType");
    switch (financeType) {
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
  }, [form]);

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
      referral: data.referral,
    });
  };

  const typeSelected = form.watch("financeType");

  const personalInfo =
    !!form.watch("companyName") &&
    !!form.watch("firstName") &&
    !!form.watch("lastName") &&
    !!form.watch("email");

  const isLoading = createM.isLoading;

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className={clsx([""])}>
        <h2
          className={clsx([
            "text-4xl",
            "font-semibold",
            "pb-2",
            "text-center",
            "font-serif",
          ])}
        >
          What kind of <span className={clsx(["text-sky-600"])}>financing</span>{" "}
          are you looking for?
        </h2>
        <TypeRadios form={form} />
        {typeSelected && (
          <div className={clsx([])}>
            <div className={clsx(["grid", "grid-cols-2", "gap-4"])}>
              <h3 className={clsx(["text-2xl", "font-semibold"])}>
                Personal Information
              </h3>
              <div className={clsx(["col-span-2"])}>
                <FormField
                  control={form.control}
                  name="companyName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Company Name</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className={clsx(["col-span-2"])}>
                <FormField
                  control={form.control}
                  name="firstName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>First Name</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className={clsx(["col-span-2"])}>
                <FormField
                  control={form.control}
                  name="lastName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Last Name</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className={clsx(["col-span-2"])}>
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className={clsx(["col-span-2"])}>
                <FormField
                  control={form.control}
                  name="referral"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>How did you hear about us?</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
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
                  <div
                    className={clsx(["pb-6", "col-span-2", "sm:col-span-1"])}
                  >
                    <FormField
                      control={form.control}
                      name="prevYearRevenue"
                      render={({ field }) => {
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
                          <FormItem>
                            <FormLabel>
                              Previous Year Revenue:{" "}
                              <span className={clsx([""])}>
                                $
                                {(
                                  form.watch("prevYearRevenue")[0] ?? 0
                                ).toLocaleString()}
                              </span>
                            </FormLabel>
                            <FormControl>
                              <Slider
                                {...field}
                                min={min}
                                max={max}
                                step={inc}
                                onValueChange={field.onChange}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        );
                      }}
                    />
                  </div>
                  <div
                    className={clsx(["pb-6", "col-span-2", "sm:col-span-1"])}
                  >
                    <FormField
                      control={form.control}
                      name="askAmount"
                      render={({ field }) => {
                        return (
                          <FormItem>
                            <FormLabel>
                              Ask Amount: $
                              {(
                                form.getValues()?.askAmount[0] ?? 0
                              ).toLocaleString()}{" "}
                              {(form.getValues()?.askAmount[0] ?? 0) ===
                                250_000_000 && "+"}
                            </FormLabel>
                            <FormControl>
                              <Slider
                                {...field}
                                min={250_000}
                                max={
                                  (form.getValues()?.askAmount[0] ?? 0) >
                                  50_000_000
                                    ? 250_000_000
                                    : 55_000_000
                                }
                                step={250_000}
                                onValueChange={field.onChange}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        );
                      }}
                    />
                  </div>

                  <div
                    className={clsx(["pb-6", "col-span-2", "sm:col-span-1"])}
                  >
                    <FormField
                      control={form.control}
                      name="termLength"
                      render={({ field }) => {
                        return (
                          <FormItem>
                            <FormLabel>
                              Term Length:{" "}
                              {form.getValues()?.termLength[0] ?? 0} Months
                            </FormLabel>
                            <FormControl>
                              <Slider
                                {...field}
                                min={0}
                                max={84}
                                step={6}
                                onValueChange={field.onChange}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        );
                      }}
                    />
                  </div>
                  <div
                    className={clsx(["pb-6", "col-span-2", "sm:col-span-1"])}
                  >
                    <FormField
                      control={form.control}
                      name="timelineMonths"
                      render={({ field }) => {
                        return (
                          <FormItem>
                            <FormLabel>
                              Time Line:{" "}
                              {form.getValues()?.timelineMonths[0] ?? 0} Months
                            </FormLabel>
                            <FormControl>
                              <Slider
                                {...field}
                                min={0}
                                max={12}
                                step={1}
                                onValueChange={field.onChange}
                              />
                            </FormControl>
                            <FormMessage />
                            <FormDescription>
                              When do you need the funds available by?
                            </FormDescription>
                          </FormItem>
                        );
                      }}
                    />
                  </div>
                  {form.getValues()?.financeType === "ventureLeasing" && (
                    <>
                      <div
                        className={clsx([
                          "pb-6",
                          "col-span-2",
                          "sm:col-span-1",
                        ])}
                      >
                        <FormField
                          control={form.control}
                          name="amountRaised"
                          render={({ field }) => {
                            return (
                              <FormItem>
                                <FormLabel>
                                  Amount Raised: $
                                  {(
                                    form.getValues()?.amountRaised[0] ?? 0
                                  ).toLocaleString()}{" "}
                                  {form.getValues()?.amountRaised[0] ===
                                    10_000_000 && "+"}
                                </FormLabel>
                                <FormControl>
                                  <Slider
                                    {...field}
                                    min={0}
                                    max={10_000_000}
                                    step={250_000}
                                    onValueChange={field.onChange}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            );
                          }}
                        />
                      </div>
                      <div
                        className={clsx([
                          "pb-6",
                          "col-span-2",
                          "sm:col-span-1",
                        ])}
                      >
                        <FormField
                          control={form.control}
                          name="ownerInvested"
                          render={({ field }) => {
                            return (
                              <FormItem>
                                <FormLabel>
                                  Personal Investment: $
                                  {(
                                    form.getValues()?.ownerInvested[0] ?? 0
                                  ).toLocaleString()}{" "}
                                  {form.getValues()?.ownerInvested[0] ===
                                    10_000_000 && "+"}
                                </FormLabel>
                                <FormControl>
                                  <Slider
                                    {...field}
                                    min={0}
                                    max={10_000_000}
                                    step={250_000}
                                    onValueChange={field.onChange}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            );
                          }}
                        />
                      </div>

                      <div
                        className={clsx([
                          "pb-6",
                          "col-span-2",
                          "sm:col-span-1",
                        ])}
                      >
                        <FormField
                          control={form.control}
                          name="currentCash"
                          render={({ field }) => {
                            return (
                              <FormItem>
                                <FormLabel>
                                  Current Cash: $
                                  {(
                                    form.getValues()?.currentCash[0] ?? 0
                                  ).toLocaleString()}{" "}
                                  {form.getValues()?.currentCash[0] ===
                                    10_000_000 && "+"}
                                </FormLabel>
                                <FormControl>
                                  <Slider
                                    {...field}
                                    min={0}
                                    max={10_000_000}
                                    step={250_000}
                                    onValueChange={field.onChange}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            );
                          }}
                        />
                      </div>
                      <div></div>
                    </>
                  )}
                  <div
                    className={clsx(["pb-6", "col-span-2", "sm:col-span-1"])}
                  >
                    <FormField
                      control={form.control}
                      name="useOfFunds"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Use of Funds</FormLabel>
                          <FormControl>
                            <Textarea {...field} />
                          </FormControl>
                          <FormMessage />
                          <FormDescription>
                            Please describe how you plan to use the funds.
                          </FormDescription>
                        </FormItem>
                      )}
                    />
                  </div>
                  <div
                    className={clsx(["pb-6", "col-span-2", "sm:col-span-1"])}
                  >
                    <FormField
                      control={form.control}
                      name="financialStatements"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Financial Statements</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select a statement type to display" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Audited">Audited</SelectItem>
                              <SelectItem value="Reviewed">Reviewed</SelectItem>
                              <SelectItem value="Internal">
                                Internally Prepared with Tax Return
                              </SelectItem>
                            </SelectContent>
                          </Select>
                          <FormDescription>
                            What kind of financial statements can you provide?
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className={clsx(["pt-6", "text-center", "col-span-2"])}>
                    <Button color="blue" size={"lg"} disabled={isLoading}>
                      {isLoading ? "Submitting..." : "Submit"}
                    </Button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </form>
    </Form>
  );
};

export default ApplicationForm;
