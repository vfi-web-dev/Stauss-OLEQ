import React from "react";
import Table from "@/components/Table";
import { createColumnHelper } from "@tanstack/react-table";
import { api } from "@/utils/api";
import { toast } from "react-toastify";
import Loader from "@/components/ui/Loader";
import { PencilIcon, TrashIcon } from "lucide-react";
import { RouterOutputs } from "@/utils/api";
import clsx from "clsx";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTrigger,
} from "@/components/ui/Dialog";
import DefaultTaskForm from "./DefaultTaskForm";

export type GetTasks = RouterOutputs["admin"]["defaultTasks"]["getDefaults"][number];

export default function TaskTable({
  data,
}: {
  data: RouterOutputs["admin"]["defaultTasks"]["getDefaults"];
}) {
  const qc = api.useContext();

  const deleteM = api.admin.defaultTasks.deleteDefault.useMutation({
    onSuccess: () => {
      toast.success("Task deleted");
      qc.admin.defaultTasks.invalidate();
    },
    onError: (e) => {
      toast.error(e.message);
    },
  });

  const columns = [
    columnHelper.accessor("text", {
      header: "Task",
      cell: (info) => info.getValue(),
    }),
    columnHelper.display({
      header: "Edit",
      cell: (info) => {
        return (
          <Dialog>
            <DialogTrigger asChild>
              <button>
                <PencilIcon className={clsx(["h-4"])} />
              </button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>Edit Task</DialogHeader>
              <DefaultTaskForm task={info.row.original} />
            </DialogContent>
          </Dialog>
        );
      },
    }),
    columnHelper.accessor("id", {
      header: "Delete",
      cell: (info) => (
        <button
          className={clsx(["text-red-500"])}
          onClick={() => {
            if (!confirm("Are you sure you want to delete this task?")) return;
            deleteM.mutate({
              taskDefaultId: info.getValue(),
            });
          }}
        >
          {deleteM.isLoading &&
          deleteM.variables?.taskDefaultId === info.getValue() ? (
            <Loader size={"xs"} padding={"xs"} />
          ) : (
            <TrashIcon className={clsx(["h-5 w-5"])} />
          )}
        </button>
      ),
    }),
  ];

  return <Table data={data} columns={columns} />;
}

const columnHelper = createColumnHelper<GetTasks>();
