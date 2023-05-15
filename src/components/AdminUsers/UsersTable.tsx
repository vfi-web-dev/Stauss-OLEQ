import React from "react";
import Link from "next/link";
import Table from "@/components/Table";
import { createColumnHelper } from "@tanstack/react-table";
import { api } from "@/utils/api";
import { toast } from "react-toastify";
import Loader from "@/components/ui/Loader";
import { PencilIcon, TrashIcon } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/Select";
import { RouterOutputs } from "@/utils/api";
import clsx from "clsx";

export type GetAllUser = RouterOutputs["admin"]["users"]["getAll"][number];

export default function UsersTable({
  data,
  setEditUser,
}: {
  data: RouterOutputs["admin"]["users"]["getAll"];
  setEditUser: React.Dispatch<React.SetStateAction<GetAllUser | boolean>>;
}) {
  const qc = api.useContext();
  const meQ = api.user.me.useQuery();

  const lendersQ = api.admin.lenders.getAll.useQuery();

  const toggleAdminM = api.admin.users.toggleAdmin.useMutation({
    onSuccess: async () => {
      await qc.admin.users.invalidate();
      toast.success("User updated");
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  const deleteUserM = api.admin.users.delete.useMutation({
    onSuccess: () => {
      toast.success("User deleted");
      qc.admin.users.invalidate();
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  const assignLenderM = api.admin.users.assignLender.useMutation({
    onMutate: async ({ lenderId, userId }) => {
      await qc.admin.users.getAll.cancel();
      const previousUsers = qc.admin.users.getAll.getData();

      qc.admin.users.getAll.setData(undefined, (old) => {
        return old?.map((user) => {
          if (user.id === userId) {
            return {
              ...user,
              lenderId,
            };
          }
          return user;
        });
      });

      return previousUsers;
    },
    onSuccess: async () => {
      qc.admin.users.invalidate();
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  const handleLenderChange = (lenderId: string, userId: string) => {
    assignLenderM.mutate({ lenderId, userId });
  };

  const columns = [
    columnHelper.display({
      header: "Edit",
      cell: (info) => {
        return (
          <button
            onClick={() => {
              setEditUser(info.row.original);
            }}
          >
            <PencilIcon className="h-4 w-4" />
          </button>
        );
      },
    }),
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
    columnHelper.display({
      header: "Lender",
      cell: (info) => {
        return lendersQ.data
          ? (
            <Select
              onValueChange={(value: string) =>
                handleLenderChange(value, info.row.original.id)}
              value={info.row.original.lenderId || undefined}
            >
              <SelectTrigger>
                <SelectValue placeholder="Assign a lender" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={""}>No Lender</SelectItem>
                {lendersQ.data.map((lender) => {
                  return (
                    <SelectItem key={lender.id} value={lender.id}>
                      {lender.name}
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
          )
          : null;
      },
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
              toggleAdminM.variables?.id === info.row.original.id
            ? <Loader padding={"xs"} size={"xs"} />
            : info.getValue()
            ? (
              "Yes"
            )
            : (
              "No"
            )}
        </button>
      ),
    }),

    columnHelper.display({
      header: "Delete",
      cell: (info) => (
        <button
          onClick={() => {
            if (!confirm("Are you sure you want to delete this user?")) return;
            deleteUserM.mutate({
              userId: info.row.original.id,
            });
          }}
          disabled={deleteUserM.isLoading}
        >
          {deleteUserM.isLoading &&
              deleteUserM.variables?.userId === info.row.original.id
            ? <Loader size={"xs"} padding={"xs"} />
            : <TrashIcon className={clsx(["h-4", "w-4", "text-red-400"])} />}
        </button>
      ),
    }),
  ];

  return <Table data={data} columns={columns} />;
}

const columnHelper = createColumnHelper<GetAllUser>();
