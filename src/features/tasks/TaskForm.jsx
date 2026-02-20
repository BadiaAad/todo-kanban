
import { useState } from "react";

export default function TaskForm({ onSubmit, initialData = {} }) {
  const [form, setForm] = useState({
    title: initialData.title || "",
    description: initialData.description || "",
    priority: initialData.priority || "low",
    status: initialData.status || "todo",
    userId: initialData.userId || ""
  });

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div className="container mt-4">
      <div className="card p-4 shadow">
        <form onSubmit={(e) => { e.preventDefault(); onSubmit(form); }}>
          <input className="form-control mb-2"
            name="title" placeholder="Titre"
            value={form.title} onChange={handleChange} required />

          <textarea className="form-control mb-2"
            name="description"
            value={form.description} onChange={handleChange} required />

          <select className="form-select mb-2"
            name="priority"
            value={form.priority} onChange={handleChange}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>

          <button className="btn btn-primary w-100">
            Enregistrer
          </button>
        </form>
      </div>
    </div>
  );
}