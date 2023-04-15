import React from "react";
import Link from "next/link";
import Table from "@/components/Table";
import { createColumnHelper } from "@tanstack/react-table";
import { type Deal } from "@/db/schema";
import dt from "date-and-time";
import { formatDollars } from "@/utils/generalFunctions";

export default function DealsTable({ data }: { data: Deal[] }) {
  const columns = [
    columnHelper.accessor("id", {
      header: "ID",
      cell: (info) => (
        <Link href={`/admin/deals/${info.getValue()}`}>{info.getValue()}</Link>
      ),
    }),
    columnHelper.accessor("createdAt", {
      header: "Date Submitted",
      cell: (info) => dt.format(info.getValue(), "MM/DD/YYYY"),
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
    columnHelper.accessor("prevYearRevenue", {
      header: "Previous Year Revenue",
      cell: (info) => formatDollars(info.getValue()),
    }),
    columnHelper.accessor("askAmount", {
      header: "Ask Amount",
      cell: (info) => formatDollars(info.getValue()),
    }),
    columnHelper.accessor("termLength", {
      header: "Ask Amount",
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
    columnHelper.accessor("callTime", {
      header: "Appointment Time",
      cell: (info) => dt.format(info.getValue(), "MM/DD/YYYY HH:mm"),
    }),
  ];

  return <Table data={data} columns={columns} />;
}

const columnHelper = createColumnHelper<Deal>();
