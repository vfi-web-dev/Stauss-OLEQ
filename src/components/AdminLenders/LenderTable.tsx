import React from "react";
import Link from "next/link";
import Table from "@/components/Table";
import { createColumnHelper } from "@tanstack/react-table";
import { type Lender } from "@/db/schema";
import { PencilIcon } from "lucide-react";

export default function LendersTable({
  data,
  setLender,
}: {
  data: Lender[];
  setLender: React.Dispatch<React.SetStateAction<Lender | undefined>>;
}) {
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
  ];

  return <Table data={data} columns={columns} />;
}

const columnHelper = createColumnHelper<Lender>();
