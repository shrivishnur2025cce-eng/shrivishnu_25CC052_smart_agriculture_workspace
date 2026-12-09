export default function StatCard({ icon: Icon, label, value, note, tone }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${tone}`}><Icon size={20} /></div>
      <p>{label}</p>
      <h3>{value}</h3>
      <small>{note}</small>
    </div>
  );
}
