import TaskForm from "@/components/AdminDealDetails/TaskForm";
import { Checkbox } from "@/components/ui/Checkbox";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTrigger,
} from "@/components/ui/Dialog";
import Loader from "@/components/ui/Loader";
import { DealTask } from "@/db/schema";
import useQuery from "@/hooks/useQuery";
import { api } from "@/utils/api";
import clsx from "clsx";
import dt from "date-and-time";
import { PencilIcon, TrashIcon } from "lucide-react";
import React from "react";
import { toast } from "react-toastify";

export default function TaskCheckbox({
  task,
}: {
  task: DealTask;
}) {
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const dealId = useQuery("dealId");

  const qc = api.useContext();

  const deleteM = api.admin.deals.deleteDealTask.useMutation({
    onMutate: async ({ taskId }) => {
      await qc.admin.deals.getTasks.cancel();
      const old = qc.admin.deals.getTasks.getData({
        dealId,
      });

      qc.admin.deals.getTasks.setData({
        dealId,
      }, (old) => {
        return old?.filter((t) => {
          return t.id !== taskId;
        });
      });

      return { old };
    },
    onSuccess: () => {
      qc.admin.deals.getTasks.invalidate();
    },
    onError: (e, _, ctx) => {
      qc.admin.deals.getTasks.setData({ dealId }, ctx?.old);
      toast.error(e.message);
    },
  });

  const editM = api.admin.deals.updateDealTask.useMutation({
    onMutate: async (variables) => {
      await qc.admin.deals.getTasks.cancel();
      const { taskId, text, dueDate, complete } = variables;
      const old = qc.admin.deals.getTasks.getData({
        dealId,
      });

      qc.admin.deals.getTasks.setData({
        dealId,
      }, (old) => {
        const updated = old?.map((t) => {
          if (t.id === taskId) {
            return {
              ...t,
              text: text ?? t.text,
              dueDate: dueDate ?? t.dueDate,
              complete: complete ?? t.complete,
            };
          } else {
            return t;
          }
        });

        const completed = updated?.filter((t) =>
          t.complete
        ).sort((a, b) => a.dueDate.getTime() - b.dueDate.getTime()) ?? [];

        const incomplete = updated?.filter((t) =>
          !t.complete
        ).sort((a, b) =>
          a.dueDate.getTime() - b.dueDate.getTime()
        ) ?? [];

        return [...incomplete, ...completed];
      });

      return { old };
    },
    onSuccess: () => {
      qc.admin.deals.getTasks.invalidate();
    },
    onError: (e, _, ctx) => {
      qc.admin.deals.getTasks.setData({
        dealId,
      }, ctx?.old);
      toast.error(e.message);
    },
  });

  const isLoading = deleteM.isLoading && deleteM.variables?.taskId === task.id;

  return (
    <div
      className={clsx([
        "py-2",
      ])}
    >
      <div
        className={clsx([
          "items-center",
          "flex",
          "space-x-2",
          "justify-between",
        ])}
      >
        <Checkbox
          className={clsx(["h-6 w-6", "rounded-md"])}
          checked={task.complete}
          id={task.id}
          onCheckedChange={(e) => {
            editM.mutate({
              taskId: task.id,
              complete: !!e.valueOf(),
            });
          }}
        />
        <div>
          <label
            htmlFor={task.id}
            className={clsx([
              "font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
              colorSwitch(task.dueDate, task.complete),
            ])}
          >
            {task.text}
          </label>
          <p
            className={clsx([
              "text-sm",
              "italic",
            ])}
          >
            {dt.format(new Date(task.dueDate), "MMM DD, YYYY")}
          </p>
        </div>
        <div className="flex-1 flex justify-end">
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <button className={clsx(["pr-3"])}>
                <PencilIcon className={clsx(["h-5"])} />
              </button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>Edit Task</DialogHeader>
              <TaskForm task={task} next={() => setDialogOpen(false)} />
            </DialogContent>
          </Dialog>
          <button
            onClick={() => {
              if (!confirm("Are you sure you want to delete this task?")) {
                return;
              }
              deleteM.mutate({
                taskId: task.id,
              });
            }}
            disabled={isLoading}
          >
            {isLoading
              ? <Loader size={"xs"} padding={"xs"} />
              : <TrashIcon className={clsx(["h-5 w-5", "text-red-600"])} />}
          </button>
        </div>
      </div>
    </div>
  );
}

export const daysUntil = (date: Date) => {
  return Math.round(dt.subtract(new Date(date), new Date()).toDays());
};

const colorSwitch = (date: Date, complete: boolean) => {
  if (complete) return "text-green-500";

  const days = daysUntil(date);

  if (days < 2) {
    return "text-red-500";
  } else if (days < 7) {
    return "text-amber-500";
  } else {
    return "text-gray-500";
  }
};
