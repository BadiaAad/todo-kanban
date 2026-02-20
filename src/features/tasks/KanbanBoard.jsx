import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { fetchTasks } from "./tasksSlice";
import KanbanColumn from "../../components/KanbanColumn";

export default function KanbanBoard() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  return (
    <div className="container mt-4">
      <div className="row">
        <KanbanColumn title="To Do" status="todo" />
        <KanbanColumn title="In Progress" status="in-progress" />
        <KanbanColumn title="Done" status="done" />
      </div>
    </div>
  );
}