import { useEffect, useState } from "react";
import SummaryCards from "./SummaryCards.jsx";

export default function App() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("/data/work-items.json")
      .then((res) => res.json())
      .then(setData);
  }, []);

  if (!data) return <p>Loading...</p>;

  return (
    <main className="main">
      <h1>All work</h1>
      <SummaryCards items={data.items} today={data.today} />
    </main>
  );
}