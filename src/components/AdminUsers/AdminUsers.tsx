import React from "react";
import clsx from "clsx";
import { api } from "@/utils/api";
import UsersTable from "@/components/AdminUsers/UsersTable";
import UserForm from "@/components/AdminUsers/UserForm";
import { User } from "@/db/schema";
import { Button } from "@/components/ui/Button";

export default function AdminUsers() {
  const [editUser, setEditUser] = React.useState<User | boolean>(false);
  const userQ = api.admin.users.getAll.useQuery();

  return (
    <div className={clsx([""])}>
      <UsersTable data={userQ.data ?? []} setEditUser={setEditUser} />
      {editUser && <UserForm user={editUser} setEditUser={setEditUser} />}
      {!editUser && (
        <div className={clsx(["py-4"])}>
          <Button onClick={() => setEditUser(true)}>Create User</Button>
        </div>
      )}
    </div>
  );
}
