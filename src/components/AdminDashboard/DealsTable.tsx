import React from "react";
import Link from "next/link";
import Table from "@/components/Table";
import { createColumnHelper } from "@tanstack/react-table";
import dt from "date-and-time";
import { formatDollars } from "@/utils/generalFunctions";
import { DealForTable } from "@/components/AdminDashboard";
import { api } from "@/utils/api";
import {
  SelectTrigger,
  Select,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/Select";
import { toast } from "react-toastify";
import { PencilIcon } from "lucide-react";

export default function DealsTable({ data }: { data: DealForTable[] }) {
  const qc = api.useContext();
  const lendersQ = api.admin.lenders.allIndividuals.useQuery();

  const assignLenderM = api.admin.deals.assignLender.useMutation({
    onMutate: async ({ userId, dealId }) => {
      await qc.admin.deals.getAll.cancel();
      const previousDeals = qc.admin.deals.getAll.getData();

      qc.admin.deals.getAll.setData(undefined, (old) => {
        return old?.map((deal) => {
          if (deal.id === dealId) {
            return {
              ...deal,
              lenderId: userId,
            };
          }
          return deal;
        });
      });

      return previousDeals;
    },
    onError: (err) => {
      toast.error(err.message);
    },
    onSettled: async () => {
      await qc.admin.deals.getAll.invalidate();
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
        return lendersQ.data ? (
          <Select
            onValueChange={(value) => {
              assignLenderM.mutate({
                dealId: info.row.original.id,
                userId: value,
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
        ) : null;
      },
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
      cell: (info) =>
        info.getValue()
          ? dt.format(
              info.getValue() ?? new Date("2000-12-01"),
              "MM/DD/YYYY HH:mm"
            )
          : null,
    }),
  ];

  return <Table data={data} columns={columns} />;
}

const columnHelper = createColumnHelper<DealForTable>();
