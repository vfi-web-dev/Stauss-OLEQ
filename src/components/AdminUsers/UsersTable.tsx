import React from "react";
import Link from "next/link";
import Table from "@/components/Table";
import { createColumnHelper } from "@tanstack/react-table";
import { api } from "@/utils/api";
import { toast } from "react-toastify";
import Loader from "@/components/ui/Loader";
import { type User } from "@/db/schema";

export default function UsersTable({ data }: { data: User[] }) {
  const qc = api.useContext();
  const meQ = api.user.me.useQuery();

  const toggleAdminM = api.admin.users.toggleAdmin.useMutation({
    onSuccess: async () => {
      await qc.admin.users.invalidate();
      toast.success("User updated");
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  const columns = [
    columnHelper.accessor("firstName", {
      header: "First Name",
      cell: (info) => info.getValue(),
    }),

    columnHelper.accessor("lastName", {
      header: "Last Name",
      cell: (info) => info.getValue(),
    }),
    columnHelper.accessor("email", {
      header: "Email",
      cell: (info) => (
        <Link href={`/admin/users/${info.row.original.id}`}>
          {info.getValue()}
        </Link>
      ),
    }),
    columnHelper.accessor("isAdmin", {
      header: "Admin",
      cell: (info) => (
        <button
          className={info.getValue() ? "text-green-400" : "text-red-400"}
          disabled={meQ.data?.id === info.row.original.id}
          onClick={() => {
            toggleAdminM.mutate({
              id: info.row.original.id,
              isAdmin: !info.getValue(),
            });
          }}
        >
          {toggleAdminM.isLoading &&
          toggleAdminM.variables?.id === info.row.original.id ? (
            <Loader padding={"xs"} size={"xs"} />
          ) : info.getValue() ? (
            "Yes"
          ) : (
            "No"
          )}
        </button>
      ),
    }),
  ];

  return <Table data={data} columns={columns} />;
}

const columnHelper = createColumnHelper<User>();
