import React from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import InputGroup from "@/components/ui/InputGroup";
import { Button } from "@/components/ui/Button";
import { api } from "@/utils/api";
import { toast } from "react-toastify";
import clsx from "clsx";
import { DealTask } from "@/db/schema";
import useQuery from "@/hooks/useQuery";

const TaskForm = ({ task, next }: { task?: DealTask; next?: () => void }) => {
  const dealId = useQuery("dealId");
  const qc = api.useContext();
  const formSchema = z.object({
    text: z.string().max(512),
    dueDate: z.string(),
  });

  type TFormSchema = z.infer<typeof formSchema>;

  const form = useForm<TFormSchema>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      text: task?.text ?? "",
      dueDate: task?.dueDate.toISOString().slice(0, 10) ??
        new Date().toISOString().slice(0, 10),
    },
  });

  const errors = form.formState.errors;

  const createM = api.admin.deals.insertDealTask.useMutation({
    onSuccess: async () => {
      await qc.admin.deals.invalidate();
      toast.success("Task created");
      form.reset();
      next && next();
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  const updateM = api.admin.deals.updateDealTask.useMutation({
    onMutate: async (variables) => {
      await qc.admin.deals.getTasks.cancel();
      const { taskId, text, dueDate, complete } = variables;
      const old = qc.admin.deals.getTasks.getData({
        dealId,
      });

      qc.admin.deals.getTasks.setData({
        dealId,
      }, (old) => {
        return old?.map((t) => {
          if (t.id === taskId) {
            return {
              ...t,
              text: text ?? t.text,
              dueDate: dueDate ?? t.dueDate,
              complete: complete ?? t.complete,
            };
          } else {
            return t;
          }
        });
      });

      return { old };
    },
    onSuccess: () => {
      qc.admin.deals.getTasks.invalidate();
      next && next();
    },
    onError: (e, _, ctx) => {
      qc.admin.deals.getTasks.setData({
        dealId,
      }, ctx?.old);
      toast.error(e.message);
    },
  });

  const onSubmit = (data: TFormSchema) => {
    if (task) {
      updateM.mutate({
        taskId: task.id,
        dueDate: new Date(data.dueDate),
        text: data.text,
      });
    } else {
      createM.mutate({
        dealId,
        dueDate: new Date(data.dueDate),
        text: data.text,
      });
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
      <InputGroup
        type="date"
        error={errors?.dueDate}
        label="Due Date"
        {...form.register("dueDate")}
      />
      <div className={clsx(["py-3", "space-x-3"])}>
        <Button disabled={isLoading}>{isLoading ? "Saving..." : "Save"}</Button>
      </div>
    </form>
  );
};

export default TaskForm;
