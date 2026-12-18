import { PRIORITY_OPTIONS, STATUS_LABEL } from "./Utils.js";

export default function Filters({
  clients,
  people,
  client,
  owner,
  status,
  priority,
  query,
  onClient,
  onOwner,
  onStatus,
  onPriority,
  onQuery,
  onClear,
}) {
  const active = client || owner || status || priority || query.trim();

  return (
    <div className="filters" role="search" aria-label="Filter work items">
      <input
        type="search"
        aria-label="Search work items"
        placeholder="Search title, brand, or ID…"
        value={query}
        onChange={(e) => onQuery(e.target.value)}
      />
      <select
        aria-label="Client"
        value={client}
        onChange={(e) => onClient(e.target.value)}
      >
        <option value="">All clients</option>
        {clients.map((c) => (
          <option key={c.name} value={c.name}>
            {c.name}
          </option>
        ))}
      </select>
      <select
        aria-label="Owner"
        value={owner}
        onChange={(e) => onOwner(e.target.value)}
      >
        <option value="">All owners</option>
        {people.map((p) => (
          <option key={p.initials} value={p.initials}>
            {p.name} ({p.role})
          </option>
        ))}
      </select>
      <select
        aria-label="Status"
        value={status}
        onChange={(e) => onStatus(e.target.value)}
      >
        <option value="">All statuses</option>
        {Object.entries(STATUS_LABEL).map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
      <select
        aria-label="Priority"
        value={priority}
        onChange={(e) => onPriority(e.target.value)}
      >
        <option value="">All priorities</option>
        {PRIORITY_OPTIONS.map((p) => (
          <option key={p} value={p}>
            {p[0].toUpperCase() + p.slice(1)}
          </option>
        ))}
      </select>
      {active && (
        <button className="btn" type="button" onClick={onClear}>
          Clear filters
        </button>
      )}
    </div>
  );
}
