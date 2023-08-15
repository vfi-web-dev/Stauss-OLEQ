import React from "react";
import clsx from "clsx";
import { api } from "@/utils/api";
import dt from "date-and-time";
import useQuery from "@/hooks/useQuery";
import TaskList from "@/components/AdminDealDetails/TaskList";
import TaskForm from "@/components/AdminDealDetails/TaskForm";
import NoteForm from "@/components/AdminDealDetails/NoteForm";
import NotesList from "@/components/AdminDealDetails/NotesList";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTrigger,
} from "@/components/ui/Dialog";
import { Button } from "@/components/ui/Button";
import { toast } from "react-toastify";
import { Checkbox } from "@/components/ui/Checkbox";
import { PencilIcon } from "lucide-react";
import ExpectedIncomeForm from "@/components/AdminDealDetails/ExpectedIncomeForm";
import RecordIncomeForm from "@/components/AdminDealDetails/RecordIncomeForm";
import { useRouter } from "next/router";

export default function AdminDealDetails() {
  const dealId = useQuery("dealId");
  const [noteDialog, setNoteDialog] = React.useState(false);
  const [taskDialog, setTaskDialog] = React.useState(false);
  const qc = api.useContext();
  const router = useRouter();

  const { data: deal } = api.admin.deals.get.useQuery(
    { dealId },
    { enabled: !!dealId },
  );

  const deleteM = api.admin.deals.delete.useMutation({
    onSuccess: () => {
      qc.admin.deals.search.invalidate();
      router.push("/admin");
    },
  });

  const updateM = api.admin.deals.update.useMutation({
    onMutate: async (data) => {
      await qc.admin.deals.get.cancel();

      const oldData = qc.admin.deals.get.getData({ dealId });

      const { dealId: dataId, ...rest } = data;

      const filteredObj = Object.fromEntries(
        Object.entries(rest).filter(([_, value]) => value !== undefined),
      );

      qc.admin.deals.get.setData({ dealId }, (old) => {
        if (!old) return undefined;
        return {
          ...old,
          ...filteredObj,
        };
      });

      return { oldData };
    },
    onSettled: () => {
      qc.admin.deals.invalidate();
    },
    onError: (e, _, ctx) => {
      qc.admin.deals.get.setData({ dealId }, ctx?.oldData);
      toast.error(e.message);
      qc.admin.deals.invalidate();
    },
  });

  if (!deal) return null;

  const {
    firstName,
    lastName,
    email,
    companyName,
    createdAt,
    financeType,
    askAmount,
    prevYearRevenue,
    termLength,
    amountRaised,
    currentCash,
    ownerInvested,
    financialStatements,
    useOfFunds,
    timelineMonths,
    closed,
    expectedLenderIncome,
    expectedCustomerIncome,
    customerIncome,
    lenderIncome,
    referral,
  } = deal;

  return (
    <div className={clsx(["container", "px-4", "md:px-12"])}>
      <div className={clsx(["flex", "justify-between"])}>
        <h1 className={clsx(["text-2xl", "font-semibold"])}>{companyName}</h1>
        <div className={clsx(["flex", "items-center"])}>
          <div className={clsx(["pr-6"])}>
            <Button
              onClick={() => {
                if (confirm("Are you sure you want to delete this deal?")) {
                  deleteM.mutate({
                    dealId,
                  });
                }
              }}
              size="sm"
              variant="destructive"
              disabled={deleteM.isLoading}
            >
              {deleteM.isLoading ? "Deleting..." : "Delete Deal"}
            </Button>
          </div>
          <Checkbox
            id="markComplete"
            className={clsx(["h-6 w-6", "rounded-md", "mr-3"])}
            checked={closed}
            onCheckedChange={(checked) =>
              updateM.mutate({
                dealId,
                closed: !!checked.valueOf(),
              })
            }
          />
          <label
            htmlFor="markComplete"
            className={clsx([
              "text-2xl",
              "font-semibold",
              closed && "text-green-400",
            ])}
          >
            Deal Closed
          </label>
        </div>
      </div>
      <div>
        <h3 className={clsx(["text-xl"])}>{getType(financeType)}</h3>
      </div>
      <div className={clsx(["py-2"])}>
        <h3 className={clsx(["text-lg"])}>
          {firstName} {lastName}
        </h3>
        <h4 className={clsx(["italic"])}>{email}</h4>
      </div>
      <div className={clsx(["py-2"])}>
        <p>Submitted: {dt.format(createdAt, "MMMM D, YYYY")}</p>
      </div>
      <div className={clsx(["py-2"])}>
        <p>Referral: {referral}</p>
      </div>
      <div className={clsx(["py-2"])}>
        <h3 className={clsx(["text-xl"])}>Loan Details</h3>
        <div className={clsx(["grid", "grid-cols-4"])}>
          <FinancialLabel
            label="Ask Amount"
            value={askAmount}
            className={clsx(["col-span-4", "md:col-span-1"])}
          />
          <TextLabel
            label="Desired Term"
            value={`${termLength} months`}
            className={clsx(["col-span-4", "md:col-span-1"])}
          />
          <TextLabel
            label="Time Line"
            value={`${timelineMonths} months`}
            className={clsx(["col-span-4", "md:col-span-1"])}
          />
          <TextLabel
            label="Financial Statements"
            value={financialStatements}
            className={clsx(["col-span-4", "md:col-span-1"])}
          />
          <TextLabel
            label="Use of Funds"
            value={useOfFunds}
            className={clsx(["col-span-4"])}
          />
        </div>
      </div>
      <div className={clsx(["py-2"])}>
        <h3 className={clsx(["text-xl"])}>Financials</h3>
        <div className={clsx(["grid", "grid-cols-4"])}>
          <FinancialLabel
            label="Previous Year Revenue"
            value={prevYearRevenue}
            className={clsx(["col-span-4", "md:col-span-1"])}
          />
          {financeType === "ventureLeasing" && (
            <>
              <FinancialLabel
                label="Amount Raised"
                value={amountRaised}
                className={clsx(["col-span-4", "md:col-span-1"])}
              />
              <FinancialLabel
                label="Current Cash"
                value={currentCash}
                className={clsx(["col-span-4", "md:col-span-1"])}
              />
              <FinancialLabel
                label="Owner Invested"
                value={ownerInvested}
                className={clsx(["col-span-4", "md:col-span-1"])}
              />
            </>
          )}
        </div>
      </div>
      <div className={clsx(["py-2"])}>
        <Dialog>
          <DialogTrigger asChild>
            <button
              className={clsx([
                "text-2xl",
                "flex",
                "items-center",
                "justify-start",
              ])}
            >
              <span>Expected Fees </span>
              <PencilIcon className={clsx(["h-5", "w-5", "ml-3"])} />
            </button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>Add Expected Income</DialogHeader>
            <ExpectedIncomeForm deal={deal} />
          </DialogContent>
        </Dialog>
        <div className={clsx(["grid", "grid-cols-4"])}>
          <FinancialLabel
            label="Expected Lender Income"
            value={expectedLenderIncome}
            className={clsx(["col-span-4"])}
          />
          <FinancialLabel
            label="Expected Customer Income"
            value={expectedCustomerIncome}
            className={clsx(["col-span-4"])}
          />
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <button
              className={clsx([
                "text-2xl",
                "flex",
                "items-center",
                "justify-start",
              ])}
            >
              <span>Recorded Fees </span>
              <PencilIcon className={clsx(["h-5", "w-5", "ml-3"])} />
            </button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>Add Collected Fee</DialogHeader>
            <RecordIncomeForm deal={deal} />
          </DialogContent>
        </Dialog>
        <div className={clsx(["grid", "grid-cols-4"])}>
          <FinancialLabel
            label="Lender Income"
            value={lenderIncome}
            className={clsx(["col-span-4"])}
          />
          <FinancialLabel
            label="Customer Income"
            value={customerIncome}
            className={clsx(["col-span-4"])}
          />
        </div>
      </div>
      <div className={clsx(["py-4"])}>
        <TaskList />
        <NotesList />
      </div>
      <div className={clsx(["py-3", "flex", "space-x-4"])}>
        <Dialog open={noteDialog} onOpenChange={setNoteDialog}>
          <DialogTrigger asChild>
            <Button>Add New Note</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>Add New Note</DialogHeader>
            <NoteForm next={() => setNoteDialog(false)} />
          </DialogContent>
        </Dialog>
        <Dialog open={taskDialog} onOpenChange={setTaskDialog}>
          <DialogTrigger asChild>
            <Button>Add New Task</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>Add New Task</DialogHeader>
            <TaskForm next={() => setTaskDialog(false)} />
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}

const TextLabel = ({
  label,
  value,
  className,
}: {
  label: string;
  value: string | number | null;
  className?: string;
}) => {
  if (!value) return null;
  return (
    <div className={clsx(["py-1", className])}>
      <h4 className={clsx(["text-sm", "italic"])}>{label}</h4>
      <p className={clsx(["font-semibold"])}>{value}</p>
    </div>
  );
};

const FinancialLabel = ({
  label,
  value,
  className,
}: {
  label: string;
  value: number | null;
  className?: string;
}) => {
  if (!value) return null;
  return (
    <div className={clsx(["py-1", className])}>
      <h4 className={clsx(["text-sm", "italic"])}>{label}</h4>
      <p className={clsx(["font-semibold"])}>${value.toLocaleString()}</p>
    </div>
  );
};

const getType = (financeType: string) => {
  switch (financeType) {
    case "ventureLeasing":
      return "Venture Leasing";
    case "middleMarket":
      return "Middle Market";
    case "upperMiddleMarket":
      return "Upper Middle Market";
    case "largeTicket":
      return "Large Ticket";
    default:
      return "Other";
  }
};
