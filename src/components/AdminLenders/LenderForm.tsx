import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import InputGroup from "@/components/ui/InputGroup";
import { Button } from "@/components/ui/Button";

const LenderForm = () => {
  const formSchema = z.object({
    name: z.string().min(1).max(255),
  });

  type TFormSchema = z.infer<typeof formSchema>;

  const form = useForm<TFormSchema>({
    resolver: zodResolver(formSchema),
  });

  const errors = form.formState.errors;

  const onSubmit = (data: TFormSchema) => {
    console.log(data);
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <InputGroup
        error={errors?.name}
        label="Company Name"
        {...form.register("name")}
      />
      <Button>Save</Button>
    </form>
  );
};

export default LenderForm;
