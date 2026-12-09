import { useState } from 'react';
import { Plus, CheckCircle2, Circle } from 'lucide-react';

export default function Tasks({ tasks, onAdd, onToggle }) {
  const [form, setForm] = useState({ title: '', category: 'Crop care', dueDate: '' });
  const [showForm, setShowForm] = useState(false);
  function submit(e) {
    e.preventDefault();
    onAdd({ ...form, completed: false });
    setForm({ title: '', category: 'Crop care', dueDate: '' });
    setShowForm(false);
  }
  return <section className="page-stack">
    <div className="page-intro"><div><h1>Farm tasks</h1><p>Plan daily activities and mark them complete.</p></div><button className="primary-button" onClick={() => setShowForm(!showForm)}><Plus size={17} /> Add task</button></div>
    {showForm && <form className="form-panel" onSubmit={submit}><h3>Create a task</h3><div className="form-grid"><label className="wide-label">Task title<input required value={form.title} placeholder="e.g. Check irrigation" onChange={e => setForm({ ...form, title: e.target.value })} /></label><label>Category<select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}><option>Crop care</option><option>Irrigation</option><option>Soil health</option><option>Harvest</option><option>Other</option></select></label><label>Due date<input type="date" value={form.dueDate} onChange={e => setForm({ ...form, dueDate: e.target.value })} /></label></div><div className="form-actions"><button type="button" className="outline-button" onClick={() => setShowForm(false)}>Cancel</button><button className="primary-button">Create task</button></div></form>}
    <div className="content-card"><div className="table-heading"><div><h3>Activity checklist</h3><p>{tasks.filter(t => !t.completed).length} tasks remaining</p></div><span className="count-badge">{tasks.filter(t => t.completed).length}/{tasks.length} done</span></div>
      <div className="task-list">{tasks.map((task, i) => <div className={`task-row ${task.completed ? 'task-done' : ''}`} key={task._id || i}><button className="task-check" onClick={() => onToggle(task._id, !task.completed)} aria-label="Toggle task">{task.completed ? <CheckCircle2 size={21} /> : <Circle size={21} />}</button><div className="task-main"><strong>{task.title}</strong><small>{task.category} {task.dueDate ? `· Due ${task.dueDate}` : ''}</small></div><span className={`task-status ${task.completed ? 'done' : ''}`}>{task.completed ? 'Completed' : 'Pending'}</span></div>)}
      {tasks.length === 0 && <p className="empty-note">No tasks yet. Add an activity to get started.</p>}</div>
    </div>
  </section>;
}
