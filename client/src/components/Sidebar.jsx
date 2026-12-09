import { LayoutDashboard, Sprout, Tractor, ClipboardList, CloudSun, Bot, Leaf } from 'lucide-react';

const links = [
  ['Dashboard', LayoutDashboard],
  ['Crops', Sprout],
  ['Farms', Tractor],
  ['Tasks', ClipboardList],
  ['Weather', CloudSun],
  ['AI Assistant', Bot]
];

export default function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon"><Leaf size={22} /></div>
        <div><strong>FarmWorks<span> AI</span></strong><small>SMART AGRICULTURE</small></div>
      </div>
      <p className="menu-label">WORKSPACE</p>
      <nav>
        {links.map(([label, Icon]) => (
          <button key={label} className={`nav-link ${activePage === label ? 'active' : ''}`} onClick={() => onNavigate(label)}>
            <Icon size={18} /><span>{label}</span>
          </button>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <div className="help-card">
          <div className="help-icon"><Sprout size={18} /></div>
          <strong>Grow smarter</strong>
          <p>Keep your farm activities organized in one place.</p>
        </div>
        <small className="version">FarmWorks AI · Beginner Demo</small>
      </div>
    </aside>
  );
}
