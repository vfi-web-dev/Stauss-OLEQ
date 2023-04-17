import React from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import InputGroup from "@/components/ui/InputGroup";
import { Button } from "@/components/ui/Button";
import { api } from "@/utils/api";
import { toast } from "react-toastify";
import clsx from "clsx";
import { GetAllUser } from "@/components/AdminUsers/UsersTable";

const UserForm = ({
  user,
  setEditUser,
}: {
  user?: GetAllUser | boolean;
  setEditUser: React.Dispatch<React.SetStateAction<GetAllUser | boolean>>;
}) => {
  const qc = api.useContext();
  const formSchema = z.object({
    email: z.string().email().max(100),
    firstName: z.string().max(50),
    lastName: z.string().max(50),
  });

  type TFormSchema = z.infer<typeof formSchema>;

  const form = useForm<TFormSchema>({
    resolver: zodResolver(formSchema),
    defaultValues:
      typeof user !== "boolean"
        ? {
            email: user?.email ?? "",
            firstName: user?.firstName ?? "",
            lastName: user?.lastName ?? "",
          }
        : undefined,
  });

  const errors = form.formState.errors;

  const createM = api.admin.users.create.useMutation({
    onSuccess: async () => {
      await qc.admin.users.invalidate();
      setEditUser(false);
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  const updateM = api.admin.users.update.useMutation({
    onSuccess: async () => {
      await qc.admin.users.invalidate();
      setEditUser(false);
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  const onSubmit = (data: TFormSchema) => {
    if (typeof user === "boolean") {
      createM.mutate(data);
    } else if (user?.id) {
      updateM.mutate({ ...data, id: user.id });
    }
  };

  const isLoading = createM.isLoading || updateM.isLoading;

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <InputGroup
        error={errors?.firstName}
        label="First Name"
        {...form.register("firstName")}
      />
      <InputGroup
        error={errors?.lastName}
        label="Last Name"
        {...form.register("lastName")}
      />
      <InputGroup
        error={errors?.email}
        label="Email"
        {...form.register("email")}
      />
      <div className={clsx(["py-3", "space-x-3"])}>
        <Button disabled={isLoading}>{isLoading ? "Saving..." : "Save"}</Button>
        <Button type="button" onClick={() => setEditUser(false)}>
          Cancel
        </Button>
      </div>
    </form>
  );
};

export default UserForm;
