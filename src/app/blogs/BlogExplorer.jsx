"use client";

import { memo, useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import ArticleArt from "./ArticleArt";
import { formatDate, getTheme } from "./utils";

const ORBIT = [
  { cat: "ai", s: 38, i: 0 },
  { cat: "seo", s: 56, i: 1, rev: true },
  { cat: "web", s: 74, i: 2 },
  { cat: "design", s: 46, i: 0, rev: true, at: "35%" },
  { cat: "software", s: 64, i: 1, at: "70%" },
];

/* Pointer-follow spotlight. One delegated handler for a whole group of cards. */
function useSpotlight() {
  return (e) => {
    if (e.pointerType !== "mouse") return;
    const card = e.target.closest?.(".jr-card");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    card.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };
}

function Meta({ item }) {
  return (
    <div className="jr-meta">
      {item.date && <time dateTime={item.date}>{formatDate(item.date)}</time>}
      {item.date && <i aria-hidden="true" />}
      <span>{item.readTime}</span>
    </div>
  );
}

const Card = memo(function Card({ item, index }) {
  return (
    <article
      className="jr-card jr-reveal"
      data-cat={getTheme(item.category)}
      style={{ "--i": index % 3 }}
    >
      <Link href={`/blogs/${item.slug}`} aria-label={`Read ${item.title}`}>
        <ArticleArt category={item.category} slug={item.slug} />
        <div className="jr-card-body">
          <div className="jr-card-top">
            <span className="jr-chip">{item.category}</span>
            <span className="jr-arrow" aria-hidden="true">↗</span>
          </div>
          <h3>{item.title}</h3>
          <p>{item.excerpt}</p>
          <Meta item={item} />
        </div>
      </Link>
    </article>
  );
});

export default function BlogExplorer({ items, year }) {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const deferred = useDeferredValue(search);
  const inputRef = useRef(null);
  const onMove = useSpotlight();

  // "/" focuses the search field
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "/" || e.metaKey || e.ctrlKey) return;
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      e.preventDefault();
      inputRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const sorted = useMemo(
    () =>
      [...items].sort(
        (a, b) => (b.date ? Date.parse(b.date) : 0) - (a.date ? Date.parse(a.date) : 0)
      ),
    [items]
  );

  const categories = useMemo(() => {
    const counts = new Map();
    items.forEach((i) => counts.set(i.category, (counts.get(i.category) || 0) + 1));
    return [["All", items.length], ...counts];
  }, [items]);

  const query = deferred.trim().toLowerCase();

  const filtered = useMemo(
    () =>
      sorted.filter(
        (i) =>
          (category === "All" || i.category === category) &&
          (!query || i.haystack.includes(query))
      ),
    [sorted, category, query]
  );

  const featured = sorted[0];
  const showFeatured = !query && category === "All" && featured;
  const list = showFeatured ? filtered.filter((i) => i.slug !== featured.slug) : filtered;
  const latest = featured?.date ? formatDate(featured.date) : "—";

  return (
    <div className="jr-wrap">
      {/* ───── Hero ───── */}
      <header className="jr-hero">
        <div className="jr-orbit" aria-hidden="true">
          <div className="jr-core">U.</div>
          {ORBIT.map((o) => (
            <div
              key={o.cat}
              className={`jr-ring ${o.rev ? "rev" : ""}`}
              style={{ "--r": o.i, "--s": `${o.s}s`, "--at": o.at || "50%" }}
            >
              <i data-cat={o.cat} />
            </div>
          ))}
        </div>

        <p className="jr-eyebrow">
          <b /> The UniSoft Journal
        </p>

        <h1 className="jr-h1">
          <span className="line"><span style={{ "--d": 0 }}>Insights that power</span></span>
          <span className="line"><span style={{ "--d": 1 }}><em>digital growth.</em></span></span>
        </h1>

        <div className="jr-hero-foot">
          <p className="jr-lede">
            Practical guides on web development, SEO, design and AI automation,
            written by the team that builds them every day.
          </p>

          <dl className="jr-stats">
            <div><dt>Articles</dt><dd>{String(items.length).padStart(2, "0")}</dd></div>
            <div><dt>Topics</dt><dd>{String(categories.length - 1).padStart(2, "0")}</dd></div>
            <div><dt>Latest</dt><dd>{latest}</dd></div>
          </dl>
        </div>
      </header>

      {/* ───── Topic ticker ───── */}
      <div className="jr-marquee" aria-hidden="true">
        <div>
          {[0, 1].map((k) => (
            <ul key={k}>
              {categories.slice(1).map(([c]) => (
                <li key={c} data-cat={getTheme(c)}>{c}</li>
              ))}
              <li>Next.js</li>
              <li>Core Web Vitals</li>
              <li>Design Systems</li>
              <li>Automation</li>
            </ul>
          ))}
        </div>
      </div>

      {/* ───── Featured ───── */}
      {showFeatured && (
        <section className="jr-section" onPointerMove={onMove} aria-labelledby="jr-feat">
          <div className="jr-section-head">
            <span id="jr-feat" className="jr-label">01 — Editor&apos;s pick</span>
            <span className="jr-label">Latest story</span>
          </div>

          <article className="jr-card jr-feature jr-reveal" data-cat={getTheme(featured.category)}>
            <Link href={`/blogs/${featured.slug}`}>
              <ArticleArt category={featured.category} slug={featured.slug} />
              <div className="jr-feature-body">
                <div className="jr-feature-top">
                  <span className="jr-chip">{featured.category}</span>
                  <Meta item={featured} />
                </div>
                <h2>{featured.title}</h2>
                <p>{featured.excerpt}</p>
                <span className="jr-cta">
                  Read the story <span className="jr-cta-arrow" aria-hidden="true">↗</span>
                </span>
              </div>
            </Link>
          </article>
        </section>
      )}

      {/* ───── Library ───── */}
      <section className="jr-section" id="all-articles" aria-labelledby="jr-lib">
        <div className="jr-lib-head">
          <div>
            <span className="jr-label">The knowledge library</span>
            <h2 id="jr-lib">Explore our thinking<span>.</span></h2>
          </div>
          <span className="jr-count" aria-live="polite">
            {String(filtered.length).padStart(2, "0")} {filtered.length === 1 ? "story" : "stories"}
          </span>
        </div>

        <div className="jr-toolbar">
          <label className="jr-search">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.7" />
              <path d="m16 16 4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
            <input
              ref={inputRef}
              type="search"
              placeholder="Search articles, topics…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search blog articles"
            />
            {search ? (
              <button type="button" onClick={() => setSearch("")} aria-label="Clear search">×</button>
            ) : (
              <kbd aria-hidden="true">/</kbd>
            )}
          </label>

          <div className="jr-filters" role="group" aria-label="Filter articles by category">
            {categories.map(([c, count]) => (
              <button
                key={c}
                type="button"
                data-cat={getTheme(c)}
                className={category === c ? "is-active" : ""}
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
              >
                {c}
                <sup>{count}</sup>
              </button>
            ))}
          </div>
        </div>

        {list.length > 0 ? (
          <div className="jr-grid" key={category} onPointerMove={onMove}>
            {list.map((item, i) => (
              <Card key={item.slug} item={item} index={i} />
            ))}
          </div>
        ) : (
          <div className="jr-empty">
            <span className="jr-label">No stories found</span>
            <h3>Nothing here just yet.</h3>
            <p>Try another keyword or explore a different topic.</p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setCategory("All");
              }}
            >
              Clear filters →
            </button>
          </div>
        )}
      </section>

      {/* ───── Closing ───── */}
      <footer className="jr-closing">
        <span className="jr-label">Built on curiosity. Driven by technology.</span>
        <Link href="/contact" className="jr-closing-link">
          Have a project in mind?
          <em>Let&apos;s talk</em>
          <span aria-hidden="true">↗</span>
        </Link>
        <span className="jr-label">© {year} UniSoft Journal</span>
      </footer>
    </div>
  );
}