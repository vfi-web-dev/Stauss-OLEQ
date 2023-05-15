import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import InputGroup from "@/components/ui/InputGroup";
import { api, RouterOutputs } from "@/utils/api";
import { toast } from "react-toastify";
import { Button } from "@/components/ui/Button";

export default function ExpectedIncomeForm({
  deal,
}: {
  deal: RouterOutputs["admin"]["deals"]["get"];
}) {
  const qc = api.useContext();
  const formSchema = z.object({
    expectedCustomerIncome: z.number().int(),
    expectedLenderIncome: z.number().int(),
  });

  type TFormSchema = z.infer<typeof formSchema>;

  const form = useForm<TFormSchema>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      expectedLenderIncome: deal.expectedLenderIncome ?? 0,
      expectedCustomerIncome: deal.expectedCustomerIncome ?? 0,
    },
  });

  const updateM = api.admin.deals.update.useMutation({
    onSuccess: () => {
      qc.admin.deals.search.invalidate();
      qc.admin.deals.get.invalidate();
    },
    onError: () => {
      toast.error("Error updating field");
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
        label={"Expected Lender Income"}
        error={errors.expectedLenderIncome}
        {...form.register("expectedLenderIncome", {
          valueAsNumber: true,
        })}
      />
      <InputGroup
        label={"Expected Customer Income"}
        error={errors.expectedCustomerIncome}
        {...form.register("expectedCustomerIncome", {
          valueAsNumber: true,
        })}
      />
      <Button disabled={isLoading}>{isLoading ? "Saving" : "Save"}</Button>
    </form>
  );
}
