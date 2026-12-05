import { getTheme } from "./utils";

/* Generative, zero-image artwork.
   Every article gets a unique composition (seeded by its slug) built from a
   motif that matches its topic. Pure SVG + CSS: no network requests, no JS. */

function rng(seed) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  let a = h >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const n = (v) => Math.round(v * 10) / 10;

function Network({ seed }) {
  const r = rng(seed);
  const pts = Array.from({ length: 9 }, () => [n(50 + r() * 300), n(35 + r() * 180)]);
  const seen = new Set();
  const edges = [];
  pts.forEach((p, i) => {
    pts
      .map((q, j) => ({ j, d: (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 }))
      .filter((o) => o.j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 2)
      .forEach(({ j }) => {
        const key = [i, j].sort().join("-");
        if (!seen.has(key)) {
          seen.add(key);
          edges.push([p, pts[j]]);
        }
      });
  });
  return (
    <>
      {edges.map(([a, b], i) => (
        <path key={i} className="st jr-draw" pathLength="1" opacity=".55"
          style={{ "--d": `${i * 0.08}s` }} d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} />
      ))}
      {pts.map((p, i) => (
        <g key={i}>
          <circle cx={p[0]} cy={p[1]} r={i % 3 === 0 ? 9 : 5} className="jr-fill jr-pulse"
            style={{ "--d": `${i * 0.2}s` }} />
          {i % 3 === 0 && <circle cx={p[0]} cy={p[1]} r="16" className="st" opacity=".35" />}
        </g>
      ))}
    </>
  );
}

function Growth({ seed }) {
  const r = rng(seed);
  const bars = Array.from({ length: 9 }, (_, i) => {
    const h = 30 + i * 15 + r() * 24;
    return { x: 40 + i * 36, h: n(h) };
  });
  const line = bars.map((b, i) => `${i ? "L" : "M"}${b.x + 11} ${n(222 - b.h - 14)}`).join("");
  return (
    <>
      {bars.map((b, i) => (
        <rect key={i} x={b.x} y={222 - b.h} width="22" height={b.h} rx="4" className="jr-fill jr-bar"
          style={{ "--d": `${i * 0.05}s` }} opacity={0.18 + i * 0.07} />
      ))}
      <path className="st jr-draw" pathLength="1" strokeWidth="2.4" d={line} />
      <circle cx="318" cy="52" r="26" className="st" />
      <path className="st" d="M337 71l18 18" strokeWidth="4" />
    </>
  );
}

function Layers({ seed }) {
  const r = rng(seed);
  const o = n(r() * 12);
  return (
    <>
      {[0, 1, 2].map((i) => (
        <g key={i} className={`jr-win jr-win-${i}`}>
          <rect x={60 + i * 34 + o} y={40 + i * 30} width="230" height="130" rx="12" className="st jr-glass" />
          <circle cx={78 + i * 34 + o} cy={58 + i * 30} r="3.5" className="jr-fill" />
          <circle cx={90 + i * 34 + o} cy={58 + i * 30} r="3.5" className="jr-fill" opacity=".6" />
          <circle cx={102 + i * 34 + o} cy={58 + i * 30} r="3.5" className="jr-fill" opacity=".3" />
          {i === 2 && (
            <>
              <path className="st jr-draw" pathLength="1" d={`M${80 + i * 34 + o} 98L${200 + i * 34 + o} 98`} />
              <path className="st jr-draw" pathLength="1" style={{ "--d": ".15s" }} d={`M${80 + i * 34 + o} 118L${250 + i * 34 + o} 118`} />
              <path className="st jr-draw" pathLength="1" style={{ "--d": ".3s" }} d={`M${80 + i * 34 + o} 138L${160 + i * 34 + o} 138`} />
            </>
          )}
        </g>
      ))}
    </>
  );
}

function Curve({ seed }) {
  const r = rng(seed);
  const a = [50, n(150 + r() * 50)];
  const b = [350, n(40 + r() * 50)];
  const c1 = [n(130 + r() * 40), n(20 + r() * 40)];
  const c2 = [n(240 + r() * 40), n(170 + r() * 50)];
  return (
    <>
      <path className="st" strokeDasharray="3 5" opacity=".5" d={`M${a}L${c1}M${b}L${c2}`} />
      <path className="st jr-draw" pathLength="1" strokeWidth="3" d={`M${a}C${c1} ${c2} ${b}`} />
      {[c1, c2].map((p, i) => (
        <circle key={i} cx={p[0]} cy={p[1]} r="6" className="st jr-pulse" style={{ "--d": `${i * 0.3}s` }} />
      ))}
      {[a, b].map((p, i) => (
        <rect key={i} x={p[0] - 7} y={p[1] - 7} width="14" height="14" rx="2" className="jr-fill" />
      ))}
    </>
  );
}

function Code({ seed }) {
  const r = rng(seed);
  const rows = Array.from({ length: 7 }, (_, i) => ({
    x: i % 3 === 1 ? 54 : i % 3 === 2 ? 72 : 36,
    w: n(40 + r() * 70),
  }));
  return (
    <>
      <path className="st jr-draw" pathLength="1" strokeWidth="9" d="M150 80L95 125L150 170" />
      <path className="st jr-draw" pathLength="1" strokeWidth="9" style={{ "--d": ".2s" }} d="M250 80L305 125L250 170" />
      <path className="st jr-draw" pathLength="1" strokeWidth="9" style={{ "--d": ".1s" }} d="M222 62L178 188" />
      {rows.map((o, i) => (
        <rect key={i} x={o.x + 280} y={30 + i * 26} width={o.w * 0.6} height="5" rx="2.5" className="jr-fill" opacity=".18" />
      ))}
      {rows.map((o, i) => (
        <rect key={i} x={o.x - 20} y={40 + i * 26} width={o.w * 0.6} height="5" rx="2.5" className="jr-fill" opacity=".18" />
      ))}
    </>
  );
}

function Rings() {
  return (
    <>
      {[28, 48, 68, 88].map((rad, i) => (
        <path key={rad} className="st jr-draw" pathLength="1" strokeWidth={i === 0 ? 5 : 2.4}
          style={{ "--d": `${i * 0.12}s` }} opacity={1 - i * 0.18}
          d={`M${200 - rad} 60v${70 - i * 6}a${rad} ${rad} 0 0 0 ${rad * 2} 0v-${70 - i * 6}`} />
      ))}
    </>
  );
}

const MOTIFS = { ai: Network, seo: Growth, web: Layers, design: Curve, software: Code };

export default function ArticleArt({ category, slug, className = "" }) {
  const theme = getTheme(category);
  const Motif = MOTIFS[theme] || Rings;
  return (
    <div className={`jr-art ${className}`} data-cat={theme} aria-hidden="true">
      <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" focusable="false">
        <Motif seed={slug || category} />
      </svg>
    </div>
  );
}