import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import InputGroup from "@/components/ui/InputGroup";
import { api, RouterOutputs } from "@/utils/api";
import { toast } from "react-toastify";
import { Button } from "@/components/ui/Button";
import { Switch } from "@/components/ui/Switch";
import clsx from "clsx";

export default function RecordIncomeForm({
  deal,
}: {
  deal: RouterOutputs["admin"]["deals"]["get"];
}) {
  const qc = api.useContext();
  const formSchema = z.object({
    amount: z.number().int(),
    fromCustomer: z.boolean(),
  });

  type TFormSchema = z.infer<typeof formSchema>;

  const form = useForm<TFormSchema>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fromCustomer: false,
    },
  });

  const updateM = api.admin.income.insert.useMutation({
    onSuccess: () => {
      qc.admin.deals.search.invalidate();
      qc.admin.deals.get.invalidate();
    },
    onError: () => {
      toast.error("Error Addoing Income");
      qc.admin.deals.search.invalidate();
      qc.admin.deals.get.invalidate();
    },
  });

  const onSubmit = (data: TFormSchema) => {
    updateM.mutate({
      dealId: deal.id,
      ...data,
    });
  };

  const errors = form.formState.errors;

  const isLoading = updateM.isLoading;

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <InputGroup
        label={"Payment Amount"}
        error={errors.amount}
        {...form.register("amount", {
          valueAsNumber: true,
        })}
      />

      <div className={clsx(["flex", "items-center", "py-3"])}>
        <Switch
          id={"fromCustomer"}
          onCheckedChange={(value) => form.setValue("fromCustomer", value)}
        />
        <label htmlFor="fromCustomer" className="ml-2">
          {form.watch("fromCustomer") ? "Customer Payment" : "Lender Payment"}
        </label>
      </div>

      <Button disabled={isLoading}>{isLoading ? "Saving" : "Save"}</Button>
    </form>
  );
}
