import * as React from "react";

import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import type { ColumnDef } from "@tanstack/react-table";
import clsx from "clsx";

export default function Table<Data,>({
  data,
  columns,
}: {
  data: Data[];
  columns: ColumnDef<Data, any>[];
}) {
  const memoColumns = React.useMemo(() => columns, [columns]);
  const memoData = React.useMemo(() => data, [data]);

  const table = useReactTable({
    data: memoData,
    columns: memoColumns,
    getCoreRowModel: getCoreRowModel(),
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
                  {header.isPlaceholder ? null : flexRender(
                    header.column.columnDef.header,
                    header.getContext(),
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
              className={clsx([])}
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
