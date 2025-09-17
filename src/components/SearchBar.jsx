import React, { useState } from "react";
import { useSelector } from "react-redux";

export default function SearchBar() {
  const [q, setQ] = useState("");
  const data = useSelector((s) => s.dashboard);

  const results = q
    ? data.categories.flatMap((cat) =>
        cat.widgets
          .filter((w) => (w.name + " " + w.text).toLowerCase().includes(q.toLowerCase()))
          .map((w) => ({ ...w, categoryTitle: cat.title }))
      )
    : [];

  return (
    <div>
      <div className="search-bar">
        <input
          className="search-input"
          placeholder="Search widgets across categories..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>

      {q && (
        <div style={{ background: "#fff", padding: 12, borderRadius: 8, marginBottom: 12 }}>
          <div style={{ fontWeight: 600, marginBottom: 8 }}>Search results ({results.length})</div>
          {results.length === 0 && <div style={{ color: "#6b7280" }}>No widgets found</div>}
          {results.map((r) => (
            <div key={r.id} style={{ padding: 8, borderBottom: "1px solid #f1f5f9" }}>
              <div style={{ fontWeight: 600 }}>{r.name}</div>
              <div style={{ color: "#6b7280", fontSize: 13 }}>{r.text}</div>
              <div style={{ fontSize: 12, color: "#9ca3af" }}>Category: {r.categoryTitle}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}