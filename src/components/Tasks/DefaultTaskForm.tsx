import React from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import InputGroup from "@/components/ui/InputGroup";
import { Button } from "@/components/ui/Button";
import { api } from "@/utils/api";
import { toast } from "react-toastify";
import clsx from "clsx";
import { TaskDefault } from "@/db/schema";

const DefaultTaskForm = ({ task }: { task?: TaskDefault }) => {
  const qc = api.useContext();
  const formSchema = z.object({
    text: z.string().max(512),
  });

  type TFormSchema = z.infer<typeof formSchema>;

  const form = useForm<TFormSchema>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      text: task?.text ?? "",
    },
  });

  const errors = form.formState.errors;

  const createM = api.admin.defaultTasks.createDefault.useMutation({
    onSuccess: async () => {
      await qc.admin.defaultTasks.invalidate();
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  const updateM = api.admin.defaultTasks.updateDefault.useMutation({
    onSuccess: async () => {
      await qc.admin.defaultTasks.invalidate();
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  const onSubmit = (data: TFormSchema) => {
    if (task) {
      updateM.mutate({
        taskDefaultId: task.id,
        ...data,
      });
    } else {
      createM.mutate(data);
    }
  };

  const isLoading = createM.isLoading || updateM.isLoading;

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <InputGroup
        error={errors?.text}
        label="Task Text"
        {...form.register("text")}
      />
      <div className={clsx(["py-3", "space-x-3"])}>
        <Button disabled={isLoading}>{isLoading ? "Saving..." : "Save"}</Button>
      </div>
    </form>
  );
};

export default DefaultTaskForm;
