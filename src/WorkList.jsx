import { useState } from "react";
import { formatDate, PRIORITY_RANK, STATUS_LABEL } from "./Utils.js";

const PAGE_SIZE_GROUPED = 15;
const PAGE_SIZE_FLAT = 30;

function dueText(item, today) {
  const date = formatDate(item.due);
  if (item.status === "done") return date;
  const days = (new Date(item.due) - new Date(today)) / 86400000;
  if (days < 0) return `${-days} ${days === -1 ? "day" : "days"} late · ${date}`;
  if (days === 0) return "Due today";
  return `Due ${date}`;
}

function byDueThenPriority(a, b) {
  return (
    a.due.localeCompare(b.due) ||
    PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority]
  );
}

function byDueDescThenPriority(a, b) {
  return (
    b.due.localeCompare(a.due) ||
    PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority]
  );
}

export default function WorkList({
  items,
  today,
  people,
  grouped,
  sortDesc = false,
  isEmptyDataset = false,
  hasActiveFilters = false,
  onClearFilters,
}) {
  const initialLimit = grouped ? PAGE_SIZE_GROUPED : PAGE_SIZE_FLAT;
  const [sectionLimits, setSectionLimits] = useState({});

  if (isEmptyDataset) {
    return (
      <div className="empty">
        <p className="empty-title">No work items yet.</p>
        <p>When jobs are added to the tracker, late, blocked, and upcoming work will show up here.</p>
        <a className="btn empty-action" href="./">
          Load normal view
        </a>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="empty">
        <p className="empty-title">No work matches this view or filter.</p>
        <p>
          {hasActiveFilters
            ? "Clear your filters or switch to another summary card."
            : "Try selecting another summary card above."}
        </p>
        {hasActiveFilters && onClearFilters && (
          <button className="btn empty-action" type="button" onClick={onClearFilters}>
            Clear filters
          </button>
        )}
      </div>
    );
  }

  const sorter = sortDesc ? byDueDescThenPriority : byDueThenPriority;
  const sorted = [...items].sort(sorter);
  const personOf = (initials) => people.find((p) => p.initials === initials);

  const renderItem = (i) => {
    const late = i.status !== "done" && i.due < today;
    const blocked = i.status === "blocked";
    const important = i.priority === "urgent" || i.priority === "high";
    const rowClass = late ? "late" : blocked ? "blocked" : "";
    const statusClass = blocked
      ? "tag warn"
      : i.status === "client_review"
        ? "tag client"
        : "tag";

    return (
      <li key={i.id} className={rowClass}>
        <strong>{i.title}</strong>
        <span className="meta">
          {i.client} · {i.brand} · {i.type} ·{" "}
          {i.owners
            .map((initials) => {
              const p = personOf(initials);
              return p ? p.name : initials;
            })
            .join(", ")}
        </span>
        <div className="tags">
          <span className={late ? "tag red" : "tag"}>{dueText(i, today)}</span>
          <span className={statusClass}>{STATUS_LABEL[i.status] ?? i.status}</span>
          {important ? (
            <span className={i.priority === "urgent" ? "tag red" : "tag"}>
              {i.priority}
            </span>
          ) : (
            <span className="tag quiet">{i.priority}</span>
          )}
          <code className="item-id">{i.id}</code>
        </div>
      </li>
    );
  };

  const sections = grouped
    ? [
        { key: "overdue", title: "Overdue", test: (i) => i.due < today },
        { key: "today", title: "Due today", test: (i) => i.due === today },
        { key: "upcoming", title: "Upcoming", test: (i) => i.due > today },
      ]
    : [{ key: "all", title: null, test: () => true }];

  return (
    <>
      {sections.map((s) => {
        const allRows = sorted.filter(s.test);
        if (allRows.length === 0) return null;
        const limit = sectionLimits[s.key] ?? initialLimit;
        const visibleRows = allRows.slice(0, limit);
        const remaining = allRows.length - visibleRows.length;

        return (
          <section key={s.key}>
            {s.title && (
              <h2 className="group-title">
                {s.title}
                <small className={s.title === "Overdue" ? "danger" : ""}>
                  {allRows.length}
                </small>
              </h2>
            )}
            <ul className="list">{visibleRows.map(renderItem)}</ul>
            {remaining > 0 && (
              <button
                className="btn more"
                type="button"
                onClick={() =>
                  setSectionLimits((prev) => ({
                    ...prev,
                    [s.key]: limit + initialLimit,
                  }))
                }
              >
                Show more{s.title ? ` ${s.title.toLowerCase()}` : ""} ({remaining} left)
              </button>
            )}
          </section>
        );
      })}
    </>
  );
}
