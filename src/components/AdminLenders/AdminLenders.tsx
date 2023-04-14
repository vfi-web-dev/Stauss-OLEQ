import React from "react";
import clsx from "clsx";
import LenderForm from "@/components/AdminLenders/LenderForm";
import { Lender } from "@/db/schema";
import { Button } from "@/components/ui/Button";
import { api } from "@/utils/api";
import LendersTable from "@/components/AdminLenders/LenderTable";

export default function AdminLenders() {
  const [lender, setLender] = React.useState<Lender | undefined>(undefined);
  const [showForm, setShowForm] = React.useState(false);

  const lendersQ = api.admin.lenders.getAll.useQuery();

  return (
    <div className={clsx([""])}>
      {lendersQ.data && (
        <LendersTable data={lendersQ.data} setLender={setLender} />
      )}
      {(lender || showForm) && (
        <LenderForm
          lender={lender}
          cancel={() => {
            setLender(undefined);
            setShowForm(false);
          }}
        />
      )}
      {!lender && !showForm && (
        <Button onClick={() => setShowForm(true)}>New Lender</Button>
      )}
    </div>
  );
}
