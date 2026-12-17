import { useEffect, useState } from "react";
import SummaryCards from "./SummaryCards.jsx";
import WorkList from "./WorkList.jsx";

export default function App() {
  const [data, setData] = useState(null);
  const [selected, setSelected] = useState("Due today");

  useEffect(() => {
    fetch("/data/work-items.json")
      .then((res) => res.json())
      .then(setData);
  }, []);

  if (!data) return <p>Loading...</p>;

  const { items, today } = data;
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
      <h1>All work</h1>
      <SummaryCards views={views} selected={selected} onSelect={setSelected} />
      <WorkList items={views.find((v) => v.label === selected).list} />
    </main>
  );
}
