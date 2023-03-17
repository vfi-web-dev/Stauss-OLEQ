import React from "react";
import clsx from "clsx";
import { api } from "@/utils/api";
import UsersTable from "@/components/AdminUsers/UsersTable";

export default function AdminUsers() {
  const userQ = api.admin.users.getAll.useQuery();

  return (
    <div className={clsx([""])}>
      <UsersTable data={userQ.data ?? []} />
    </div>
  );
}
