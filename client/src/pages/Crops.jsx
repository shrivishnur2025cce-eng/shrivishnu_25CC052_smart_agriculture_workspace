import { useState } from 'react';
import { Plus, Sprout } from 'lucide-react';

export default function Crops({ crops, onAdd }) {
  const [form, setForm] = useState({ name: '', variety: '', area: '', status: 'Growing' });
  const [showForm, setShowForm] = useState(false);
  function submit(event) {
    event.preventDefault();
    if (!form.name.trim()) return;
    onAdd({ ...form, area: Number(form.area) || 0, plantedDate: new Date().toISOString().slice(0, 10) });
    setForm({ name: '', variety: '', area: '', status: 'Growing' });
    setShowForm(false);
  }
  return (
    <section className="page-stack">
      <div className="page-intro"><div><h1>Crop management</h1><p>Record your crops and follow their growth.</p></div><button className="primary-button" onClick={() => setShowForm(!showForm)}><Plus size={17} /> Add crop</button></div>
      {showForm && <form className="form-panel" onSubmit={submit}><h3>Add a new crop</h3><div className="form-grid">
        <label>Crop name<input required placeholder="e.g. Rice" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></label>
        <label>Variety<input placeholder="e.g. ADT 43" value={form.variety} onChange={e => setForm({ ...form, variety: e.target.value })} /></label>
        <label>Area (acres)<input type="number" min="0" step="0.1" placeholder="e.g. 2.5" value={form.area} onChange={e => setForm({ ...form, area: e.target.value })} /></label>
        <label>Status<select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}><option>Growing</option><option>Healthy</option><option>Harvested</option><option>Needs attention</option></select></label>
      </div><div className="form-actions"><button type="button" className="outline-button" onClick={() => setShowForm(false)}>Cancel</button><button className="primary-button">Save crop</button></div></form>}
      <div className="content-card"><div className="table-heading"><div><h3>Your crops</h3><p>{crops.length} crop records</p></div><span className="count-badge">{crops.length} total</span></div>
        {crops.length ? <div className="table-wrap"><table><thead><tr><th>Crop</th><th>Variety</th><th>Area</th><th>Planted date</th><th>Status</th></tr></thead><tbody>{crops.map((crop, i) => <tr key={crop._id || i}><td><span className="table-crop-icon"><Sprout size={16} /></span><strong>{crop.name}</strong></td><td>{crop.variety || '—'}</td><td>{crop.area} acres</td><td>{crop.plantedDate || '—'}</td><td><span className="status-pill">{crop.status}</span></td></tr>)}</tbody></table></div> : <p className="empty-note">No crops yet. Click “Add crop” to create your first record.</p>}
      </div>
    </section>
  );
}
