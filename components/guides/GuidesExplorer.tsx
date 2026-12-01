"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Clock, Search, X } from "lucide-react";

export interface GuideCardItem {
  slug: string;
  eyebrow: string;
  title: string;
  summary: string;
  date: string;
  readTime: string;
}

export function GuidesExplorer({ guides }: { guides: GuideCardItem[] }) {
  const [selectedTopic, setSelectedTopic] = useState("All");
  const [query, setQuery] = useState("");

  const topics = useMemo(() => {
    const counts = new Map<string, number>();
    guides.forEach((g) => {
      counts.set(g.eyebrow, (counts.get(g.eyebrow) ?? 0) + 1);
    });
    return [
      { label: "All", count: guides.length },
      ...Array.from(counts.entries()).map(([label, count]) => ({
        label,
        count,
      })),
    ];
  }, [guides]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return guides.filter((g) => {
      if (selectedTopic !== "All" && g.eyebrow !== selectedTopic) return false;
      if (!q) return true;
      return `${g.title} ${g.summary} ${g.eyebrow}`.toLowerCase().includes(q);
    });
  }, [guides, selectedTopic, query]);

  return (
    <>
      <div className="gd-toolbar">
        <div
          className="gd-filter-row"
          role="tablist"
          aria-label="Filter guides by topic"
        >
          {topics.map((topic) => (
            <button
              key={topic.label}
              type="button"
              role="tab"
              aria-selected={selectedTopic === topic.label}
              className={selectedTopic === topic.label ? "is-active" : ""}
              onClick={() => setSelectedTopic(topic.label)}
            >
              <span>{topic.label}</span>
              <em>{topic.count}</em>
            </button>
          ))}
        </div>

        <div className="gd-search-box">
          <Search size={15} aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search guides, pricing, SEO..."
            aria-label="Search guides"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="gd-grid">
          {filtered.map((guide) => (
            <article className="gd-card" key={guide.slug}>
              <div className="gd-card-top">
                <span className="gd-card-badge">{guide.eyebrow}</span>
                <span className="gd-card-time">
                  <Clock size={12} aria-hidden="true" />
                  {guide.readTime}
                </span>
              </div>

              <h3>{guide.title}</h3>
              <p>{guide.summary}</p>

              <div className="gd-card-footer">
                <span className="gd-card-date">{guide.date}</span>
                <Link className="gd-card-link" href={`/guides/${guide.slug}`}>
                  Read full guide <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="gd-empty">
          <h3>No guides match “{query}”</h3>
          <p>
            Try searching for Next.js, SEO, pricing, homestay, or reset the
            topic filter.
          </p>
          <button
            type="button"
            className="gd-aqua-btn"
            onClick={() => {
              setSelectedTopic("All");
              setQuery("");
            }}
          >
            Reset Filter
          </button>
        </div>
      )}
    </>
  );
}
