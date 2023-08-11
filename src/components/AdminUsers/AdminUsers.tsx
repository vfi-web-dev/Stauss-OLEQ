import React from "react";
import clsx from "clsx";
import { api } from "@/utils/api";
import UsersTable, { GetAllUser } from "@/components/AdminUsers/UsersTable";
import UserForm from "@/components/AdminUsers/UserForm";
import { Button } from "@/components/ui/Button";

export default function AdminUsers() {
  const [editUser, setEditUser] = React.useState<GetAllUser | boolean>(false);
  const userQ = api.admin.users.getAll.useQuery();
  console.log(userQ.data);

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
