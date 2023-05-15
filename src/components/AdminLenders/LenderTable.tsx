import React from "react";
import Link from "next/link";
import Table from "@/components/Table";
import { createColumnHelper } from "@tanstack/react-table";
import { type Lender } from "@/db/schema";
import { PencilIcon, TrashIcon } from "lucide-react";
import { api } from "@/utils/api";
import { toast } from "react-toastify";
import Loader from "@/components/ui/Loader";
import clsx from "clsx";

export default function LendersTable({
  data,
  setLender,
}: {
  data: Lender[];
  setLender: React.Dispatch<React.SetStateAction<Lender | undefined>>;
}) {
  const qc = api.useContext();
  const deleteM = api.admin.lenders.delete.useMutation({
    onSuccess: () => {
      toast.success("Lender deleted");
      qc.admin.lenders.getAll.invalidate();
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  const columns = [
    columnHelper.display({
      header: "Edit",
      cell: (info) => {
        return (
          <button
            onClick={() => {
              setLender(info.row.original);
            }}
          >
            <PencilIcon className="h-4 w-4" />
          </button>
        );
      },
    }),
    columnHelper.accessor("name", {
      header: "Name",
      cell: (info) => (
        <Link href={`/admin/lender/${info.row.original.id}`}>
          {info.getValue()}
        </Link>
      ),
    }),
    columnHelper.display({
      header: "Delete",
      cell: (info) => (
        <button
          onClick={() => {
            if (!confirm("Are you sure you want to delete this lender?")) {
              return;
            }
            deleteM.mutate({
              lenderId: info.row.original.id,
            });
          }}
          disabled={deleteM.isLoading}
        >
          {deleteM.isLoading &&
              deleteM.variables?.lenderId === info.row.original.id
            ? <Loader size={"xs"} padding={"xs"} />
            : <TrashIcon className={clsx(["h-4", "w-4", "text-red-400"])} />}
        </button>
      ),
    }),
  ];

  return <Table data={data} columns={columns} />;
}

const columnHelper = createColumnHelper<Lender>();
