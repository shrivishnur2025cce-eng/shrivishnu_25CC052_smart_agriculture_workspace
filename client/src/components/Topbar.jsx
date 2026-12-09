import { Search, Bell, Sun } from 'lucide-react';

export default function Topbar({ page }) {
  return (
    <header className="topbar">
      <div><p className="eyebrow">FARM MANAGEMENT / {page.toUpperCase()}</p><h2>{page}</h2></div>
      <div className="top-actions">
        <div className="search-box"><Search size={16} /><input placeholder="Search your workspace" /></div>
        <button className="icon-button" aria-label="Notifications"><Bell size={18} /><i /></button>
        <div className="profile"><div className="avatar">FW</div><div><strong>Farm Owner</strong><small>Workspace</small></div></div>
      </div>
    </header>
  );
}
