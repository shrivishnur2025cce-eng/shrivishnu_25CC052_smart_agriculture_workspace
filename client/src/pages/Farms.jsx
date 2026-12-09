import { useState } from 'react';
import { Plus, MapPin, LandPlot } from 'lucide-react';

export default function Farms({ farms, onAdd }) {
  const [form, setForm] = useState({ name: '', location: '', area: '', soilType: 'Loamy soil' });
  const [showForm, setShowForm] = useState(false);
  function submit(e) {
    e.preventDefault();
    onAdd({ ...form, area: Number(form.area) || 0 });
    setForm({ name: '', location: '', area: '', soilType: 'Loamy soil' });
    setShowForm(false);
  }
  return <section className="page-stack">
    <div className="page-intro"><div><h1>My farms</h1><p>Keep your farm locations and land details together.</p></div><button className="primary-button" onClick={() => setShowForm(!showForm)}><Plus size={17} /> Add farm</button></div>
    {showForm && <form className="form-panel" onSubmit={submit}><h3>Register a farm</h3><div className="form-grid">
      <label>Farm name<input required value={form.name} placeholder="Green Valley Farm" onChange={e => setForm({ ...form, name: e.target.value })} /></label>
      <label>Location<input required value={form.location} placeholder="Village, District" onChange={e => setForm({ ...form, location: e.target.value })} /></label>
      <label>Area (acres)<input type="number" min="0" step="0.1" value={form.area} onChange={e => setForm({ ...form, area: e.target.value })} /></label>
      <label>Soil type<select value={form.soilType} onChange={e => setForm({ ...form, soilType: e.target.value })}><option>Loamy soil</option><option>Red soil</option><option>Black soil</option><option>Clay soil</option><option>Sandy soil</option></select></label>
    </div><div className="form-actions"><button type="button" className="outline-button" onClick={() => setShowForm(false)}>Cancel</button><button className="primary-button">Save farm</button></div></form>}
    <div className="farm-grid">{farms.map((farm, i) => <article className="farm-card" key={farm._id || i}><div className="farm-card-art"><div className="farm-art-sun" /><div className="farm-art-field field-a" /><div className="farm-art-field field-b" /><span>🌿</span></div><div className="farm-card-body"><span className="farm-type">FARM SPACE {String(i + 1).padStart(2, '0')}</span><h3>{farm.name}</h3><p><MapPin size={14} /> {farm.location}</p><div className="farm-meta"><span><LandPlot size={15} /> {farm.area} acres</span><span>{farm.soilType}</span></div></div></article>)}
    {farms.length === 0 && <div className="content-card"><p className="empty-note">No farms registered yet. Add your first farm.</p></div>}</div>
  </section>;
}
