import { useEffect, useState } from "react";
import SummaryCards from "./SummaryCards.jsx";
import WorkList from "./WorkList.jsx";
import Filters from "./Filters.jsx";
import ThemeToggle from "./ThemeToggle.jsx";
import { formatDate } from "./Utils.js";

const MODES = [
  { id: "", label: "Normal" },
  { id: "empty", label: "Empty" },
  { id: "overloaded", label: "Overloaded (5x)" },
];

const BASE_URL = import.meta.env.BASE_URL || "./";

function loadJson(path) {
  const url = `${BASE_URL}${path}`;
  return fetch(url).then((res) => {
    if (!res.ok) throw new Error(`${url}: ${res.status}`);
    return res.json();
  });
}

export default function App() {
  const mode = new URLSearchParams(window.location.search).get("mode") ?? "";
  const [data, setData] = useState(null);
  const [team, setTeam] = useState(null);
  const [error, setError] = useState(false);
  const [selected, setSelected] = useState("Overdue");
  const [client, setClient] = useState("");
  const [owner, setOwner] = useState("");
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
  const [query, setQuery] = useState("");

  useEffect(() => {
    Promise.all([
      loadJson("data/work-items.json"),
      loadJson("data/people-and-clients.json"),
    ])
      .then(([work, people]) => {
        if (mode === "empty") work.items = [];
        if (mode === "overloaded") {
          work.items = [1, 2, 3, 4, 5].flatMap((n) =>
            work.items.map((i) => ({ ...i, id: `${i.id}-${n}` })),
          );
        }
        setData(work);
        setTeam(people);
      })
      .catch(() => setError(true));
  }, [mode]);

  if (error)
    return (
      <main className="main">
        <p className="state" role="alert">
          Could not load the work data. Please refresh the page.
        </p>
      </main>
    );
  if (!data || !team)
    return (
      <main className="main">
        <p className="state">Loading work…</p>
      </main>
    );

  const { today } = data;
  const q = query.trim().toLowerCase();
  const hasActiveFilters = Boolean(client || owner || status || priority || q);

  function clearFilters() {
    setClient("");
    setOwner("");
    setStatus("");
    setPriority("");
    setQuery("");
  }

  const items = data.items.filter((i) => {
    if (client && i.client !== client) return false;
    if (owner && !i.owners.includes(owner)) return false;
    if (status && i.status !== status) return false;
    if (priority && i.priority !== priority) return false;
    if (q) {
      const hay = `${i.title} ${i.id} ${i.client} ${i.brand} ${i.type}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const open = items.filter((i) => i.status !== "done");
  const overdueList = open.filter((i) => i.due < today);
  const blockedList = open.filter((i) => i.status === "blocked");
  const dueTodayList = open.filter((i) => i.due === today);
  const doneList = items.filter((i) => i.status === "done");
  const overdueAndBlockedCount = overdueList.filter((i) => i.status === "blocked").length;
  const clientReviewCount = open.filter((i) => i.status === "client_review").length;

  const views = [
    { label: "Overdue", list: overdueList },
    { label: "Blocked", list: blockedList },
    { label: "Due today", list: dueTodayList },
    { label: "All open", list: open },
    { label: "Done", list: doneList },
  ];

  const activeView = views.find((v) => v.label === selected) ?? views[0];

  return (
    <main className="main">
      <header className="page-top">
        <div>
          <h1>All work</h1>
          <p className="asof">As of {formatDate(today, true)}</p>
        </div>
        <ThemeToggle />
      </header>
      <Filters
        clients={team.clients}
        people={team.people}
        client={client}
        owner={owner}
        status={status}
        priority={priority}
        query={query}
        onClient={setClient}
        onOwner={setOwner}
        onStatus={setStatus}
        onPriority={setPriority}
        onQuery={setQuery}
        onClear={clearFilters}
      />
      <SummaryCards views={views} selected={selected} onSelect={setSelected} />
      {data.items.length > 0 && (overdueAndBlockedCount > 0 || clientReviewCount > 0) && (
        <p className="summary-note">
          {overdueAndBlockedCount > 0 && (
            <span>
              {overdueAndBlockedCount}{" "}
              {overdueAndBlockedCount === 1 ? "job is" : "jobs are"} both overdue and
              blocked (views overlap).
            </span>
          )}
          {overdueAndBlockedCount > 0 && clientReviewCount > 0 && " · "}
          {clientReviewCount > 0 && (
            <button
              className="link-btn"
              type="button"
              onClick={() => {
                setSelected("All open");
                setStatus("client_review");
              }}
            >
              {clientReviewCount} open in client review
            </button>
          )}
        </p>
      )}
      <WorkList
        key={`${selected}|${client}|${owner}|${status}|${priority}|${q}`}
        items={activeView.list}
        today={today}
        people={team.people}
        grouped={selected === "All open"}
        sortDesc={selected === "Done"}
        isEmptyDataset={data.items.length === 0}
        hasActiveFilters={hasActiveFilters}
        onClearFilters={clearFilters}
      />
      <footer className="demo">
        <span>Data view:</span>
        {MODES.map((m) => (
          <a
            key={m.id}
            href={m.id ? `?mode=${m.id}` : "./"}
            aria-current={m.id === mode ? "true" : undefined}
          >
            {m.label}
          </a>
        ))}
      </footer>
    </main>
  );
}
