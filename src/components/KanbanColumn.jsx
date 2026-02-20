import { useSelector } from "react-redux";
import { selectTasksByStatus } from "../features/tasks/tasksSelectors";
import TaskCard from "../features/tasks/TaskCard";

export default function KanbanColumn({ title, status }) {
  const tasks = useSelector(selectTasksByStatus(status));

  return (
    <div className="col-md-4">
      <div className="card shadow">
        <div className="card-header bg-dark text-white text-center">
          {title}
        </div>
        <div className="card-body bg-light">
          {tasks.map(task => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      </div>
    </div>
  );
}