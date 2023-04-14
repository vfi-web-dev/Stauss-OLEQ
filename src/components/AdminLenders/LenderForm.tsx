import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import InputGroup from "@/components/ui/InputGroup";
import { Button } from "@/components/ui/Button";
import { Lender } from "@/db/schema";
import { api } from "@/utils/api";
import { toast } from "react-toastify";

const LenderForm = ({
  lender,
  cancel,
}: {
  lender?: Lender;
  cancel: () => void;
}) => {
  const qc = api.useContext();

  const formSchema = z.object({
    name: z.string().min(1).max(255),
  });

  type TFormSchema = z.infer<typeof formSchema>;

  const form = useForm<TFormSchema>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: lender?.name || "",
    },
  });

  const errors = form.formState.errors;

  const createM = api.admin.lenders.create.useMutation({
    onSuccess: () => {
      qc.admin.lenders.invalidate();
      toast.success("Lender created");
      cancel();
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  const updateM = api.admin.lenders.update.useMutation({
    onSuccess: () => {
      qc.admin.lenders.invalidate();
      toast.success("Lender updated");
      cancel();
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  const onSubmit = (data: TFormSchema) => {
    if (lender) {
      updateM.mutate({ lenderId: lender.id, ...data });
    } else {
      createM.mutate(data);
    }
  };

  const isLoading = createM.isLoading || updateM.isLoading;

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <InputGroup
        error={errors?.name}
        label="Company Name"
        {...form.register("name")}
      />
      <Button disabled={isLoading}>{isLoading ? "Saving..." : "Save"}</Button>
      <Button type={"button"} onClick={cancel}>
        Cancel
      </Button>
    </form>
  );
};

export default LenderForm;
