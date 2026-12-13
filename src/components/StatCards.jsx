export default function StatCards({ items }) {
  return (
    <div className="stats">
      {items.map(([icon, label, value, color]) => (
        <div className="stat-card" key={label}>
          <div className={`stat-icon ${color}`}>{icon}</div>
          <div>
            <span>{label}</span>
            <strong>{value}</strong>
          </div>
        </div>
      ))}
    </div>
  );
}
