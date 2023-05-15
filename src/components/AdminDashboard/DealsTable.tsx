import React from "react";
import Link from "next/link";
import {
  createColumnHelper,
  getSortedRowModel,
  SortingState,
} from "@tanstack/react-table";
import dt from "date-and-time";
import { formatDollars } from "@/utils/generalFunctions";
import { DealForTable } from "@/components/AdminDashboard";
import { api } from "@/utils/api";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/Select";
import { toast } from "react-toastify";
import { ChevronDownIcon, ChevronUpIcon, PencilIcon } from "lucide-react";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import type { ColumnDef } from "@tanstack/react-table";
import clsx from "clsx";
import { daysUntil } from "@/components/AdminDealDetails/TaskCheckbox";
import Loader from "@/components/ui/Loader";

export default function DealsTable(
  { data }: { data: DealForTable[] },
) {
  const qc = api.useContext();
  const lendersQ = api.admin.lenders.allIndividuals.useQuery();
  const [sorting, setSorting] = React.useState<SortingState>([]);

  const assignLenderM = api.admin.deals.update.useMutation({
    onError: (err) => {
      toast.error(err.message);
      qc.admin.deals.search.invalidate();
    },
    onSuccess: async () => {
      qc.admin.deals.search.invalidate();
    },
  });

  const columns = [
    columnHelper.accessor("id", {
      header: "Details",
      cell: (info) => (
        <Link href={`/admin/deals/${info.getValue()}`}>
          <PencilIcon />
        </Link>
      ),
    }),

    columnHelper.display({
      header: "Lender",
      cell: (info) => {
        return assignLenderM.isLoading &&
            assignLenderM.variables?.dealId === info.row.original.id
          ? <Loader padding="xs" size="sm" />
          : lendersQ.data
          ? (
            <Select
              onValueChange={(value: string) => {
                assignLenderM.mutate({
                  dealId: info.row.original.id,
                  lenderContact: value,
                });
              }}
              value={info.row.original.lenderContact || undefined}
            >
              <SelectTrigger>
                <SelectValue placeholder="Assign a lender" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={""}>No Lender</SelectItem>
                {lendersQ.data.map((lender) => {
                  return (
                    <SelectItem key={lender.id} value={lender.id}>
                      {lender.lenderName} - {lender.firstName} {lender.lastName}
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
          )
          : null;
      },
    }),
    columnHelper.accessor("createdAt", {
      header: "Date Submitted",
      cell: (info) => dt.format(info.getValue(), "MM/DD/YYYY"),
    }),
    columnHelper.accessor("dueDate", {
      header: "Next Task",
      cell: (info) =>
        info.getValue()
          ? dt.format(info.getValue() ?? new Date(), "MM/DD/YYYY")
          : "",
    }),
    columnHelper.accessor("closed", {
      header: "Deal Closed",
      cell: (info) => info.getValue() ? "Yes" : "No",
    }),
    columnHelper.accessor("companyName", {
      header: "Company Name",
      cell: (info) => info.getValue(),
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
      cell: (info) => info.getValue(),
    }),
    columnHelper.accessor("income", {
      header: "Income Received",
      cell: (info) => `$${info.getValue().toLocaleString()}`,
    }),
    columnHelper.accessor("expectedCustomerIncome", {
      header: "Customer Expected",
      cell: (info) => `$${info.getValue()?.toLocaleString() ?? 0}`,
    }),
    columnHelper.accessor("expectedLenderIncome", {
      header: "Lender Expected",
      cell: (info) => `$${info.getValue()?.toLocaleString() ?? 0}`,
    }),
    columnHelper.accessor("prevYearRevenue", {
      header: "Previous Year Revenue",
      cell: (info) => formatDollars(info.getValue()),
    }),
    columnHelper.accessor("askAmount", {
      header: "Ask Amount",
      cell: (info) => formatDollars(info.getValue()),
    }),
    columnHelper.accessor("termLength", {
      header: "Term Length",
      cell: (info) => info.getValue(),
    }),
    columnHelper.accessor("timelineMonths", {
      header: "Time Line (months)",
      cell: (info) => info.getValue(),
    }),
    columnHelper.accessor("amountRaised", {
      header: "Amount Raised",
      cell: (info) => formatDollars(info.getValue()),
    }),
    columnHelper.accessor("ownerInvested", {
      header: "Owner Invested",
      cell: (info) => formatDollars(info.getValue()),
    }),
    columnHelper.accessor("currentCash", {
      header: "Current Cash",
      cell: (info) => formatDollars(info.getValue()),
    }),
    // columnHelper.accessor("callTime", {
    //   header: "Appointment Time",
    //   cell: (info) =>
    //     info.getValue()
    //       ? dt.format(
    //         info.getValue() ?? new Date("2000-12-01"),
    //         "MM/DD/YYYY HH:mm",
    //       )
    //       : null,
    // }),
  ];

  return (
    <Table
      data={data}
      columns={columns}
      sorting={sorting}
      setSorting={setSorting}
    />
  );
}

const columnHelper = createColumnHelper<DealForTable>();

function Table({
  data,
  columns,
  sorting,
  setSorting,
}: {
  data: DealForTable[];
  columns: ColumnDef<DealForTable, any>[];
  sorting: SortingState;
  setSorting: React.Dispatch<React.SetStateAction<SortingState>>;
}) {
  const memoColumns = React.useMemo(() => columns, [columns]);
  const memoData = React.useMemo(() => data, [data]);

  const table = useReactTable({
    data: memoData,
    columns: memoColumns,
    getCoreRowModel: getCoreRowModel(),
    state: { sorting },
    getSortedRowModel: getSortedRowModel(),
    onSortingChange: setSorting,
  });

  return (
    <div className={clsx(["overflow-x-auto"])}>
      <table className="divide-slate-30 w-full divide-y">
        <thead className="bg-slate-100 text-slate-800">
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header, index) => (
                <th
                  key={header.id}
                  className={clsx(
                    "px-3 py-3.5  text-sm font-semibold",
                    index === 0 ? "text-left" : "text-right",
                  )}
                >
                  {header.isPlaceholder ? null : (
                    <div
                      className={clsx([
                        header.column.getCanSort()
                          ? "cursor-pointer select-none"
                          : "",
                      ])}
                      onClick={header.column.getToggleSortingHandler()}
                    >
                      <div>
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                      </div>
                      <div
                        className={clsx(["col-span-1", "flex justify-end"])}
                      >
                        {{
                          asc: <ChevronUpIcon className={clsx(["h-4"])} />,
                          desc: <ChevronDownIcon className={clsx(["h-4"])} />,
                        }[header.column.getIsSorted() as string] ?? null}
                      </div>
                    </div>
                  )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody className="divide-y divide-slate-300 bg-slate-50">
          {table.getRowModel().rows.map((row) => (
            <tr
              key={row.id}
              className={clsx([
                row.original.closed
                  ? "bg-green-100"
                  : colorSwitch(row.original.dueDate),
              ])}
            >
              {row.getVisibleCells().map((cell, index) => (
                <td
                  key={cell.id}
                  className={clsx(
                    "whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium sm:pl-6",
                    index === 0 ? "text-left" : "text-right",
                  )}
                >
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const colorSwitch = (date: Date | null) => {
  if (!date) return "";
  const days = daysUntil(date);

  if (days < 2) {
    return "bg-red-100";
  } else if (days < 7) {
    return "bg-amber-100";
  } else {
    return "";
  }
};
