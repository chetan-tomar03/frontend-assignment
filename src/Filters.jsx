export default function Filters({ clients, people, client, owner, onClient, onOwner }) {
  return (
    <div className="filters">
      <select aria-label="Client" value={client} onChange={(e) => onClient(e.target.value)}>
        <option value="">All clients</option>
        {clients.map((c) => (
          <option key={c.name} value={c.name}>{c.name}</option>
        ))}
      </select>
      <select aria-label="Owner" value={owner} onChange={(e) => onOwner(e.target.value)}>
        <option value="">All owners</option>
        {people.map((p) => (
          <option key={p.initials} value={p.initials}>{p.name}</option>
        ))}
      </select>
    </div>
  );
}