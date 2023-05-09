import TaskCheckbox from "@/components/AdminDealDetails/TaskCheckbox";
import useQuery from "@/hooks/useQuery";
import { api } from "@/utils/api";
import clsx from "clsx";

export default function TaskList() {
  const dealId = useQuery("dealId");

  const { data: tasks } = api.admin.tasks.getForDeal.useQuery(
    { dealId },
    { enabled: !!dealId },
  );

  return (
    <div>
      <h2
        className={clsx([
          "text-2xl",
        ])}
      >
        Todo List
      </h2>
      <ul>
        {tasks?.map((task) => <TaskCheckbox key={task.id} task={task} />)}
      </ul>
    </div>
  );
}
