export default function WorkList({ items }) {
  if (items.length === 0) return <p>Yahan koi kaam nahi hai.</p>;

  const sorted = [...items].sort((a, b) => a.due.localeCompare(b.due));

  return (
    <ul className="list">
      {sorted.map((i) => (
        <li key={i.id}>
          <strong>{i.title}</strong>
          <span>
            {i.client} · {i.brand} · {i.status.replace("_", " ")} · {i.priority} · {i.owners.join(", ")} · Due {i.due}
          </span>
        </li>
      ))}
    </ul>
  );
}