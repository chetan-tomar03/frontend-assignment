export default function SummaryCards({ items, today }) {
  const open = items.filter((i) => i.status !== "done");

  const cards = [
    { label: "Due today", list: open.filter((i) => i.due === today) },
    { label: "Overdue", list: open.filter((i) => i.due < today) },
    { label: "Blocked", list: open.filter((i) => i.status === "blocked") },
  ];

  return (
    <div className="cards">
      {cards.map((card) => (
        <div className="card" key={card.label}>
          <strong>{card.list.length}</strong>
          <span>{card.label}</span>
        </div>
      ))}
    </div>
  );
}