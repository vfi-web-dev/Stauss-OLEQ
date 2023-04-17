import DealsTable from "@/components/AdminDashboard/DealsTable";
import { RouterOutputs } from "@/utils/api";
import { api } from "@/utils/api";
import React from "react";

export type DealForTable = RouterOutputs["admin"]["deals"]["getAll"][number]

export default function AdminDashboard() {
  const dealsQ = api.admin.deals.getAll.useQuery();
  return (
    <div>
      <DealsTable data={dealsQ.data ?? []} />
    </div>
  );
}
