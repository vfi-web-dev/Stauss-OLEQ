import React from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { api } from "@/utils/api";
import { toast } from "react-toastify";
import clsx from "clsx";
import { Note } from "@/db/schema";
import useQuery from "@/hooks/useQuery";
import TextAreaGroup from "@/components/ui/TextAreaGroup";

const NoteForm = ({ note, next }: { note?: Note; next?: () => void }) => {
  const dealId = useQuery("dealId");
  const qc = api.useContext();
  const formSchema = z.object({
    note: z.string(),
  });

  type TFormSchema = z.infer<typeof formSchema>;

  const form = useForm<TFormSchema>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      note: note?.note ?? "",
    },
  });

  const errors = form.formState.errors;

  const createM = api.admin.deals.insertNote.useMutation({
    onSuccess: async () => {
      await qc.admin.deals.getNotes.invalidate();
      toast.success("Note created");
      form.reset();
      next && next();
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  const updateM = api.admin.deals.updateNote.useMutation({
    onSuccess: () => {
      qc.admin.deals.getNotes.invalidate();
      next && next();
    },
    onError: (e) => {
      toast.error(e.message);
    },
  });

  const onSubmit = (data: TFormSchema) => {
    if (note) {
      updateM.mutate({
        note: data.note,
        noteId: note.id,
      });
    } else {
      createM.mutate({
        dealId: dealId,
        note: data.note,
      });
    }
  };

  const isLoading = createM.isLoading || updateM.isLoading;

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <TextAreaGroup
        error={errors?.note}
        label="Note"
        {...form.register("note")}
        rows={8}
      />
      <div className={clsx(["py-3", "space-x-3"])}>
        <Button disabled={isLoading}>{isLoading ? "Saving..." : "Save"}</Button>
      </div>
    </form>
  );
};

export default NoteForm;
