const STATUS = {
  todo: "To do",
  in_progress: "In progress",
  client_review: "Client review",
  blocked: "Blocked",
  done: "Done",
};

function dueText(item, today) {
  const date = new Date(item.due).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
  if (item.status === "done") return date;
  const days = (new Date(item.due) - new Date(today)) / 86400000;
  if (days < 0) return `${-days} ${days === -1 ? "day" : "days"} late · ${date}`;
  if (days === 0) return "Due today";
  return `Due ${date}`;
}

export default function WorkList({ items, today, people }) {
  if (items.length === 0) return <p>Yahan koi kaam nahi hai.</p>;

  const sorted = [...items].sort((a, b) => a.due.localeCompare(b.due));
  const nameOf = (initials) => people.find((p) => p.initials === initials)?.name ?? initials;

  return (
    <ul className="list">
      {sorted.map((i) => {
        const late = i.status !== "done" && i.due < today;
        return (
          <li key={i.id} className={late ? "late" : ""}>
            <strong>{i.title}</strong>
            <span>{i.client} · {i.brand} · {i.owners.map(nameOf).join(", ")}</span>
            <div className="tags">
              <b className={late ? "tag red" : "tag"}>{dueText(i, today)}</b>
              <b className={i.status === "blocked" ? "tag solid" : "tag"}>{STATUS[i.status]}</b>
              {(i.priority === "urgent" || i.priority === "high") && (
                <b className={i.priority === "urgent" ? "tag red" : "tag"}>{i.priority}</b>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}