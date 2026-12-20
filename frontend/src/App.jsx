import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:5000/api/tasks";
const emptyForm = { title: "", description: "", status: "Pending", priority: "Medium", dueDate: "" };

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({ total: 0, pending: 0, inProgress: 0, completed: 0 });
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");

  const load = async () => {
    try {
      const params = {};
      if (search) params.search = search;
      if (statusFilter) params.status = statusFilter;
      const [t, s] = await Promise.all([axios.get(API, { params }), axios.get(API + "/stats")]);
      setTasks(t.data);
      setStats(s.data);
    } catch {
      setError("Cannot reach backend. Is the server running on port 5000?");
    }
  };

  useEffect(() => { load(); }, [search, statusFilter]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.title.trim()) return setError("Title is required");
    const body = { ...form, dueDate: form.dueDate || undefined };
    try {
      if (editId) await axios.put(`${API}/${editId}`, body);
      else await axios.post(API, body);
      setForm(emptyForm);
      setEditId(null);
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  const startEdit = (t) => {
    setEditId(t._id);
    setForm({
      title: t.title,
      description: t.description || "",
      status: t.status,
      priority: t.priority,
      dueDate: t.dueDate ? t.dueDate.slice(0, 10) : "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this task?")) return;
    await axios.delete(`${API}/${id}`);
    load();
  };

  return (
    <div className="app">
      <h1>TaskFlow</h1>
      <p className="sub">Smart Task Management System</p>

      <div className="stats">
        <div className="card"><b>{stats.total}</b><span>Total</span></div>
        <div className="card pending"><b>{stats.pending}</b><span>Pending</span></div>
        <div className="card progress"><b>{stats.inProgress}</b><span>In Progress</span></div>
        <div className="card done"><b>{stats.completed}</b><span>Completed</span></div>
      </div>

      <form className="form" onSubmit={handleSubmit}>
        <h2>{editId ? "Edit Task" : "Add Task"}</h2>
        {error && <div className="error">{error}</div>}
        <input name="title" placeholder="Title" value={form.title} onChange={handleChange} />
        <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} />
        <div className="row">
          <select name="status" value={form.status} onChange={handleChange}>
            <option>Pending</option><option>In Progress</option><option>Completed</option>
          </select>
          <select name="priority" value={form.priority} onChange={handleChange}>
            <option>Low</option><option>Medium</option><option>High</option>
          </select>
          <input type="date" name="dueDate" value={form.dueDate} onChange={handleChange} />
        </div>
        <div className="row">
          <button type="submit">{editId ? "Update Task" : "Add Task"}</button>
          {editId && <button type="button" className="ghost" onClick={() => { setEditId(null); setForm(emptyForm); }}>Cancel</button>}
        </div>
      </form>

      <div className="filters">
        <input placeholder="Search tasks..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">All Status</option>
          <option>Pending</option><option>In Progress</option><option>Completed</option>
        </select>
      </div>

      <div className="list">
        {tasks.length === 0 && <p className="empty">No tasks found.</p>}
        {tasks.map((t) => (
          <div key={t._id} className="task">
            <div>
              <h3>{t.title}</h3>
              {t.description && <p>{t.description}</p>}
              <div className="tags">
                <span className={"tag " + t.priority.toLowerCase()}>{t.priority}</span>
                <span className="tag status">{t.status}</span>
                {t.dueDate && <span className="tag">Due: {new Date(t.dueDate).toLocaleDateString()}</span>}
              </div>
            </div>
            <div className="actions">
              <button onClick={() => startEdit(t)}>Edit</button>
              <button className="danger" onClick={() => remove(t._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
