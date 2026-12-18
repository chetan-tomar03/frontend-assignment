const TONE = { Overdue: "danger", Blocked: "warn" };

export default function SummaryCards({ views, selected, onSelect }) {
  return (
    <div className="cards">
      {views.map((v) => (
        <button
          key={v.label}
          aria-pressed={v.label === selected}
          className={`card ${v.label === selected ? "active" : ""} ${TONE[v.label] ?? ""}`}
          onClick={() => onSelect(v.label)}
        >
          <strong>{v.list.length}</strong>
          <span>{v.label}</span>
        </button>
      ))}
    </div>
  );
}