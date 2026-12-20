import { useEffect, useRef, useState } from "react";
import ProductSolutionCards from "./ProductSolutionCards";

/* ---------------------------------------------------------------
   Product Solutions header
   Order: badge -> title -> category filter pills -> search box
   Usage:
     <ProductSolutionsHeader
        onFilterChange={(id) => setCategory(id)}
        onSearch={(text) => setQuery(text)}
     />
---------------------------------------------------------------- */

const DEFAULT_CATEGORIES = [
  // { id: "all", label: "Popular All Products", icon: null, count: 150 },
  //   { id: "ecommerce", label: "E-Commerce & Retail", icon: "🛒", count: 3 },
  //   { id: "food", label: "Food & Grocery", icon: "🍔", count: 1 },
  //   { id: "realestate", label: "Real Estate", icon: "🏠", count: 1 },
  //   { id: "taxi", label: "Taxi & Transport", icon: "🚕", count: 1 },
  //   { id: "booking", label: "Booking & Services", icon: "📅", count: 2 },
  //   { id: "logistics", label: "Logistics & Courier", icon: "📦", count: 1 },
  //   { id: "jobs", label: "Job & Matrimony", icon: "💼", count: 1 },
  //   { id: "healthcare", label: "Healthcare", icon: "📱", count: 1 },
  //   { id: "business", label: "Business Websites", icon: "🌐", count: 1 },
];

/* ---------- animated network background (canvas) ---------- */
function NetworkBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas.parentElement;
    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let w = 0;
    let h = 0;
    let nodes = [];
    let raf;

    const palette = ["#6366f1", "#8b5cf6", "#3b82f6", "#a78bfa"];

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = parent.clientWidth;
      h = parent.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.max(14, Math.min(46, Math.round((w * h) / 22000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: 1.6 + Math.random() * 2.6,
        glow: Math.random() > 0.72,
        color: palette[Math.floor(Math.random() * palette.length)],
      }));
    };

    const maxDist = () => Math.min(230, Math.max(130, w * 0.16));

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const md = maxDist();

      // lines
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < md) {
            ctx.strokeStyle = `rgba(139, 112, 246, ${(1 - d / md) * 0.35})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // nodes
      for (const n of nodes) {
        if (n.glow) {
          ctx.fillStyle = "rgba(99, 102, 241, 0.16)";
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r * 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = n.color;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const step = () => {
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < -10 || n.x > w + 10) n.vx *= -1;
        if (n.y < -10 || n.y > h + 10) n.vy *= -1;
      }
      draw();
      raf = requestAnimationFrame(step);
    };

    build();
    draw();
    if (!reduceMotion) raf = requestAnimationFrame(step);

    const ro = new ResizeObserver(() => {
      build();
      draw();
    });
    ro.observe(parent);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="psh-canvas" aria-hidden="true" />;
}

/* ---------- main component ---------- */
export default function ProductSolutionsHeader({
  categories = DEFAULT_CATEGORIES,
  badge = "Transform Your Life Through Vedic Wisdom",
  titleMain = " Power of Vedic ",
  titleAccent = " Astrology & Sacred Yagyas ",
  //   searchPlaceholder = "Search product solutions, tech stack…",
  onFilterChange,
  onSearch,
}) {
  const [active, setActive] = useState(categories[0]?.id ?? "all");
  const [query, setQuery] = useState("");

  const handleFilter = (id) => {
    setActive(id);
    onFilterChange && onFilterChange(id);
  };

  const handleSearch = (e) => {
    setQuery(e.target.value);
    onSearch && onSearch(e.target.value);
  };

  return (

    <>
      <section className="psh">
        <style>{css}</style>

        <div className="psh-bg" aria-hidden="true">
          <span className="psh-blob psh-blob--a" />
          <span className="psh-blob psh-blob--b" />
          <NetworkBackground />
        </div>

        <div className="psh-inner">
          <span className="psh-badge">{badge}</span>

          <h2 className="psh-title">
            {titleMain} <span className="psh-title-accent">{titleAccent}</span>
          </h2>

          <div className="psh-filters" role="tablist" aria-label="Solution categories">
            {categories.map((c) => {
              const isActive = c.id === active;
              return (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`psh-pill ${isActive ? "is-active" : ""}`}
                  onClick={() => handleFilter(c.id)}
                >
                  {c.icon && (
                    <span className="psh-pill-icon" aria-hidden="true">
                      {c.icon}
                    </span>
                  )}
                  <span className="psh-pill-label">{c.label}</span>
                  <span className="psh-count">{c.count}</span>
                </button>
              );
            })}
          </div>

          {/* <div className="psh-search">
          <svg
            className="psh-search-icon"
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={handleSearch}
            placeholder={searchPlaceholder}
            aria-label="Search product solutions"
          />
        </div> */}
        </div>
      </section>

      <ProductSolutionCards />
    </>
  );
}

/* ---------- styles ---------- */
const css = `
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&display=swap');

.psh {
  --ink: #12132b;
  --muted: #6b7185;
  --violet: #FF7722;
  --blue: #E05318;
  --line: #e5e7f3;
  --bg: #f4f6f3;
  position: relative;
  overflow: hidden;
  background: var(--bg);
  font-family: 'Outfit', system-ui, -apple-system, 'Segoe UI', sans-serif;
  color: var(--ink);
  padding: 56px 24px 44px;
  box-sizing: border-box;
}
.psh *, .psh *::before, .psh *::after { box-sizing: border-box; }

/* background layers */
.psh-bg { position: absolute; inset: 0; pointer-events: none; }
.psh-canvas { position: absolute; inset: 0; display: block; }
.psh-blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(70px);
  opacity: .55;
}
.psh-blob--a {
  width: 380px; height: 380px;
  top: -140px; left: -90px;
  background: radial-gradient(circle, #d9d2ff, transparent 70%);
}
.psh-blob--b {
  width: 420px; height: 420px;
  bottom: -190px; right: -110px;
  background: radial-gradient(circle, #cfe3ff, transparent 70%);
}
/* soft fade so lower content stays clean */
.psh-bg::after {
  content: "";
  position: absolute; inset: auto 0 0 0; height: 70px;
  background: linear-gradient(to bottom, transparent, var(--bg));
}

.psh-inner {
  position: relative;
  z-index: 1;
  max-width: 1240px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* badge */
.psh-badge {
  display: inline-block;
  padding: 8px 22px;
  border-radius: 999px;
  background: rgba(238, 234, 255, .85);
  border: 1px solid #cdc3f7;
  color: var(--violet);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: .16em;
  text-transform: uppercase;
  text-align: center;
  backdrop-filter: blur(4px);
}

/* title */
.psh-title {
  margin: 18px 0 30px;
  font-size: clamp(2rem, 5.2vw, 3.2rem);
  line-height: 1.1;
  font-weight: 700;
  letter-spacing: -.02em;
  text-align: center;
}
.psh-title-accent {
  background: linear-gradient(90deg, var(--violet), var(--blue));
  -webkit-background-clip: text;
          background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
}

/* filters */
.psh-filters {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
  gap: 10px 12px;
  width: 100%;
}
.psh-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 9px 14px 9px 16px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: rgba(255, 255, 255, .92);
  color: #3b4058;
  font: 500 14px/1 'Outfit', system-ui, sans-serif;
  cursor: pointer;
  white-space: nowrap;
  box-shadow: 0 2px 10px rgba(80, 70, 160, .08);
  transition: transform .15s ease, box-shadow .15s ease, background .2s ease, color .2s ease;
}
.psh-pill:hover { transform: translateY(-1px); box-shadow: 0 6px 16px rgba(80, 70, 160, .15); }
.psh-pill:focus-visible { outline: 3px solid rgba(91, 50, 214, .35); outline-offset: 2px; }
.psh-pill-icon { font-size: 15px; line-height: 1; }
.psh-count {
  min-width: 22px;
  height: 22px;
  padding: 0 7px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  background: #ece8ff;
  color: var(--violet);
  font-size: 12px;
  font-weight: 600;
}
.psh-pill.is-active {
  background: linear-gradient(90deg, var(--violet), var(--blue));
  border-color: transparent;
  color: #fff;
  font-weight: 600;
  box-shadow: 0 8px 20px rgba(76, 60, 210, .35);
}
.psh-pill.is-active .psh-count {
  background: rgba(255, 255, 255, .25);
  color: #fff;
}

/* search */
.psh-search {
  position: relative;
  width: 100%;
  max-width: 230px;
  margin: 16px auto 0 0;
}
.psh-search-icon {
  position: absolute;
  left: 14px; top: 50%;
  transform: translateY(-50%);
  color: #8a90a8;
  pointer-events: none;
}
.psh-search input {
  width: 100%;
  height: 40px;
  padding: 0 16px 0 38px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: rgba(255, 255, 255, .95);
  color: var(--ink);
  font: 400 14px 'Outfit', system-ui, sans-serif;
  box-shadow: 0 2px 10px rgba(80, 70, 160, .06);
  transition: border-color .2s, box-shadow .2s, max-width .2s;
}
.psh-search input::placeholder { color: #8a90a8; }
.psh-search input:focus {
  outline: none;
  border-color: #a99bf0;
  box-shadow: 0 0 0 4px rgba(99, 80, 230, .15);
}

/* ---------- responsive ---------- */
@media (min-width: 1100px) {
  .psh { padding: 60px 40px 48px; }
}

@media (max-width: 900px) {
  .psh { padding: 44px 20px 36px; }
  .psh-search { max-width: 320px; }
}

/* phones: filters become one swipeable row, search goes full width */
@media (max-width: 640px) {
  .psh { padding: 36px 16px 28px; }
  .psh-badge { font-size: 10.5px; letter-spacing: .12em; padding: 7px 16px; }
  .psh-title { margin: 14px 0 22px; }

  .psh-filters {
    flex-wrap: nowrap;
    overflow-x: auto;
    gap: 8px;
    padding: 4px 16px 14px;
    margin: 0 -16px;
    width: calc(100% + 32px);
    scroll-snap-type: x proximity;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
  }
  .psh-filters::-webkit-scrollbar { display: none; }
  .psh-pill { flex: 0 0 auto; scroll-snap-align: start; font-size: 13px; padding: 9px 12px 9px 14px; }

  .psh-search { max-width: 100%; margin-top: 4px; }
  .psh-search input { height: 44px; font-size: 15px; }
  .psh-blob { opacity: .4; }
}

@media (max-width: 380px) {
  .psh-pill-icon { display: none; }
}

@media (prefers-reduced-motion: reduce) {
  .psh-pill, .psh-search input { transition: none; }
}
`;
