import { Sprout, Tractor, ClipboardCheck, MapPinned, ArrowUpRight, Droplets, Sun, Leaf } from 'lucide-react';
import StatCard from '../components/StatCard';

export default function Dashboard({ crops, farms, tasks, onNavigate }) {
  const openTasks = tasks.filter(task => !task.completed).length;
  return (
    <>
      <section className="welcome-banner">
        <div>
          <span className="banner-tag"><Sun size={14} /> YOUR FARM AT A GLANCE</span>
          <h1>Good day, farmer <span>🌱</span></h1>
          <p>Small steps in the field create a healthier harvest. Here's your workspace overview.</p>
          <button className="light-button" onClick={() => onNavigate('AI Assistant')}>Ask Farm Assistant <ArrowUpRight size={16} /></button>
        </div>
        <div className="banner-art"><div className="sun-disc" /><div className="hill hill-one" /><div className="hill hill-two" /><div className="plant-art">🌾</div></div>
      </section>

      <div className="section-heading"><div><h3>Farm overview</h3><p>Quick summary of your agriculture workspace</p></div><span className="live-label"><i /> DEMO WORKSPACE</span></div>
      <div className="stats-grid">
        <StatCard icon={Sprout} label="Total crops" value={crops.length} note="Crops being managed" tone="green" />
        <StatCard icon={Tractor} label="Total farms" value={farms.length} note="Registered farm spaces" tone="orange" />
        <StatCard icon={ClipboardCheck} label="Pending tasks" value={openTasks} note="Activities to complete" tone="blue" />
        <StatCard icon={MapPinned} label="Cultivated area" value={`${farms.reduce((sum, farm) => sum + Number(farm.area || 0), 0).toFixed(1)} ac`} note="Across your farms" tone="purple" />
      </div>

      <div className="dashboard-columns">
        <section className="panel">
          <div className="panel-heading"><div><h3>Recent crops</h3><p>Keep an eye on your growing fields</p></div><button className="text-button" onClick={() => onNavigate('Crops')}>View all <ArrowUpRight size={15} /></button></div>
          <div className="crop-list">
            {crops.slice(0, 4).map((crop, index) => (
              <div className="crop-row" key={crop._id || index}>
                <div className={`crop-emoji crop-${index % 3}`}>{['🌾', '🍅', '🍌'][index % 3]}</div>
                <div className="crop-info"><strong>{crop.name}</strong><small>{crop.variety || 'Local variety'} · {crop.area || 0} acres</small></div>
                <span className="status-pill">{crop.status || 'Growing'}</span>
              </div>
            ))}
            {crops.length === 0 && <p className="empty-note">No crops added yet. Add your first crop from the Crops page.</p>}
          </div>
        </section>
        <section className="panel tips-panel">
          <div className="panel-heading"><div><h3>Today's field tips</h3><p>Simple reminders for your farm</p></div><div className="tip-icon"><Leaf size={18} /></div></div>
          <div className="tip-item"><div className="tip-symbol water"><Droplets size={17} /></div><div><strong>Check soil moisture</strong><p>Check the soil before watering to avoid over-irrigation.</p></div></div>
          <div className="tip-item"><div className="tip-symbol sun"><Sun size={17} /></div><div><strong>Inspect your crops</strong><p>Look for unusual spots or changes in leaf colour.</p></div></div>
          <button className="outline-button" onClick={() => onNavigate('AI Assistant')}>Get more suggestions</button>
        </section>
      </div>
    </>
  );
}
