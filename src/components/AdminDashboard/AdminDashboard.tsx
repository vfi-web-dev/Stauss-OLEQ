import DealsTable from "@/components/AdminDashboard/DealsTable";
import { api } from "@/utils/api";
import React from "react";

export default function AdminDashboard() {
  const dealsQ = api.admin.deals.getAll.useQuery();
  return (
    <div>
      <DealsTable data={dealsQ.data ?? []} />
    </div>
  );
}
