import { useState } from "react";

const STATUS = {
  todo: "To do",
  in_progress: "In progress",
  client_review: "Client review",
  blocked: "Blocked",
  done: "Done",
};

function dueText(item, today) {
  const date = new Date(item.due).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });
  if (item.status === "done") return date;
  const days = (new Date(item.due) - new Date(today)) / 86400000;
  if (days < 0)
    return `${-days} ${days === -1 ? "day" : "days"} late · ${date}`;
  if (days === 0) return "Due today";
  return `Due ${date}`;
}

export default function WorkList({ items, today, people, grouped }) {
  const [limit, setLimit] = useState(30);

  if (items.length === 0)
    return <p className="empty">No work here. Try another view or filter.</p>;

  const sorted = [...items].sort((a, b) => a.due.localeCompare(b.due));
  const visible = sorted.slice(0, limit);
  const nameOf = (initials) =>
    people.find((p) => p.initials === initials)?.name ?? initials;

  const renderItem = (i) => {
    const late = i.status !== "done" && i.due < today;
    return (
      <li key={i.id} className={late ? "late" : ""}>
        <strong>{i.title}</strong>
        <span>
          {i.client} · {i.brand} · {i.owners.map(nameOf).join(", ")}
        </span>
        <div className="tags">
          <b className={late ? "tag red" : "tag"}>{dueText(i, today)}</b>
          <b className={i.status === "blocked" ? "tag solid" : "tag"}>
            {STATUS[i.status]}
          </b>
          {(i.priority === "urgent" || i.priority === "high") && (
            <b className={i.priority === "urgent" ? "tag red" : "tag"}>
              {i.priority}
            </b>
          )}
        </div>
      </li>
    );
  };

  const sections = grouped
    ? [
        { title: "Overdue", test: (i) => i.due < today },
        { title: "Due today", test: (i) => i.due === today },
        { title: "Upcoming", test: (i) => i.due > today },
      ]
    : [{ title: null, test: () => true }];

  return (
    <>
      {sections.map((s) => {
        const rows = visible.filter(s.test);
        if (rows.length === 0) return null;
        const total = sorted.filter(s.test).length;
        return (
          <section key={s.title ?? "all"}>
            {s.title && (
              <h2 className="group-title">
                {s.title}
                <small className={s.title === "Overdue" ? "danger" : ""}>
                  {total}
                </small>
              </h2>
            )}
            <ul className="list">{rows.map(renderItem)}</ul>
          </section>
        );
      })}
      {sorted.length > limit && (
        <button className="theme-btn" onClick={() => setLimit(limit + 30)}>
          Show more ({sorted.length - limit} left)
        </button>
      )}
    </>
  );
}
