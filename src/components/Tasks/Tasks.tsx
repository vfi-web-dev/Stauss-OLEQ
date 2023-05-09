import { api } from "@/utils/api";
import clsx from "clsx";
import DefaultTaskForm from "./DefaultTaskForm";
import TaskTable from "./TaskTable";

export default function Tasks() {
  const { data: tasks } = api.admin.defaultTasks.getDefaults.useQuery();

  return (
    <div>
      <h1>Task Defaults</h1>
      <div>
        <TaskTable data={tasks ?? []} />
      </div>

      <div className={clsx(["py-6"])}>
        <h2>Create New Task Default</h2>
        <DefaultTaskForm />
      </div>
    </div>
  );
}
