import React from "react";
import clsx from "clsx";
import { useRouter } from "next/router";
import { api } from "@/utils/api";

export default function AdminDealDetails() {
  const { query } = useRouter();
  const dealId = typeof query.dealId === "string" ? query.dealId : "";

  const { data: deal } = api.admin.deals.get.useQuery(
    { dealId },
    { enabled: !!dealId }
  );

  console.log(deal);
  return <div className={clsx([""])}>deal details</div>;
}
