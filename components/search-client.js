"use client";

import { useMemo, useState } from "react";

const filters = ["All", "Course", "Resource", "Staff", "Executive", "Announcement", "Gallery"];

export function SearchClient({ index }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return index.filter((item) => {
      const matchesFilter = filter === "All" || item.type === filter;
      const haystack = `${item.title} ${item.description}`.toLowerCase();
      const matchesQuery = !normalized || haystack.includes(normalized);
      return matchesFilter && matchesQuery;
    });
  }, [filter, index, query]);

  return (
    <div className="search-shell">
      <div className="search-controls">
        <label className="search-input-wrap">
          <span className="sr-only">Search the site</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search courses, resources, staff, executives, and notices"
          />
        </label>

        <div className="filter-row" role="tablist" aria-label="Search filters">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              className={item === filter ? "filter-chip is-active" : "filter-chip"}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="search-results-meta">
        <strong>{results.length}</strong>
        <span>matching result(s)</span>
      </div>

      <div className="search-results-grid">
        {results.map((item) => (
          <a key={item.id} href={item.href} className="search-result-card">
            <span className="status-pill">{item.type}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
