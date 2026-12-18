export default function SummaryCards({ views, selected, onSelect }) {
  const tone = { Overdue: "danger", Blocked: "warn" };
  return (
    <div className="cards">
      {views.map((v) => (
        <button
          key={v.label}
          className={`card ${v.label === selected ? "active" : ""} ${tone[v.label] ?? ""}`}
          onClick={() => onSelect(v.label)}
        >
          <strong>{v.list.length}</strong>
          <span>{v.label}</span>
        </button>
      ))}
    </div>
  );
}