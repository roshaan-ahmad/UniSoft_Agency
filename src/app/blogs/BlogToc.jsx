"use client";

import { useEffect, useState } from "react";

export default function BlogToc({ headings }) {
  const [active, setActive] = useState(headings[0]?.id);

  useEffect(() => {
    const els = headings
      .map((h) => document.getElementById(h.id))
      .filter(Boolean);
    if (!els.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: "-15% 0px -70% 0px" }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [headings]);

  if (headings.length < 2) return null;

  return (
    <nav className="jr-toc" aria-label="Table of contents">
      <span className="jr-label">In this article</span>
      <ol>
        {headings.map((h, i) => (
          <li key={h.id} className={active === h.id ? "is-active" : ""}>
            <a href={`#${h.id}`} aria-current={active === h.id ? "location" : undefined}>
              <em>{String(i + 1).padStart(2, "0")}</em>
              {h.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
