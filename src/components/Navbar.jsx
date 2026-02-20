
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark navbar-expand-lg">
      <div className="container">
        <Link className="navbar-brand" to="/">Todo Kanban</Link>
        <div>
          <Link className="btn btn-outline-light me-2" to="/tasks/new">
            Nouvelle Tâche
          </Link>
          <Link className="btn btn-outline-light" to="/users">
            Utilisateurs
          </Link>
        </div>
      </div>
    </nav>
  );
}