import { useEffect, useState } from "react";
import SummaryCards from "./SummaryCards.jsx";
import WorkList from "./WorkList.jsx";
import Filters from "./Filters.jsx";
import ThemeToggle from "./ThemeToggle.jsx";

export default function App() {
  const [data, setData] = useState(null);
  const [selected, setSelected] = useState("Due today");
  const [team, setTeam] = useState(null);
  const [client, setClient] = useState("");
  const [owner, setOwner] = useState("");

  useEffect(() => {
    fetch("/data/work-items.json")
      .then((res) => res.json())
      .then((json) => {
        const mode = new URLSearchParams(window.location.search).get("mode");
        if (mode === "empty") json.items = [];
        if (mode === "overloaded") {
          json.items = [1, 2, 3, 4, 5].flatMap((n) =>
            json.items.map((i) => ({ ...i, id: `${i.id}-${n}` })),
          );
        }
        setData(json);
      });
    fetch("/data/people-and-clients.json")
      .then((res) => res.json())
      .then(setTeam);
  }, []);

  if (!data || !team) return <p>Loading...</p>;

  const { today } = data;
  const items = data.items.filter(
    (i) =>
      (!client || i.client === client) && (!owner || i.owners.includes(owner)),
  );
  const open = items.filter((i) => i.status !== "done");

  const views = [
    { label: "Due today", list: open.filter((i) => i.due === today) },
    { label: "Overdue", list: open.filter((i) => i.due < today) },
    { label: "Blocked", list: open.filter((i) => i.status === "blocked") },
    { label: "All open", list: open },
    { label: "Done", list: items.filter((i) => i.status === "done") },
  ];

  return (
    <main className="main">
      <header className="page-top">
        <h1>All work</h1>
        <ThemeToggle />
      </header>
      <Filters
        clients={team.clients}
        people={team.people}
        client={client}
        owner={owner}
        onClient={setClient}
        onOwner={setOwner}
      />
      <SummaryCards views={views} selected={selected} onSelect={setSelected} />
      <WorkList
        items={views.find((v) => v.label === selected).list}
        today={today}
        people={team.people}
        key={selected + client + owner}
        grouped={selected === "All open"}
      />
    </main>
  );
}
