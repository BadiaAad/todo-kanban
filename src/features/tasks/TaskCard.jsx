import { Link } from "react-router-dom";

export default function TaskCard({ task }) {
  const colors = { low: "success", medium: "warning", high: "danger" };

  return (
    <Link to={`/task/${task.id}`} style={{ textDecoration: "none" }}>
      <div className="card mb-2 shadow-sm">
        <div className="card-body">
          <h6>{task.title}</h6>
          <span className={`badge bg-${colors[task.priority]}`}>
            {task.priority}
          </span>
        </div>
      </div>
    </Link>
  );
}