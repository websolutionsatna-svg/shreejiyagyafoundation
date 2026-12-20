import { useEffect, useMemo, useState } from "react";

/* ------------------------------------------------------------------
   BLOG POSTS
   - src:     post image URL (leave "" for a placeholder)
   - slug:    OPTIONAL custom URL part. If you leave it out, one is made
              automatically from the title + id, so every post always has
              its own unique URL, e.g.  #/post/surya-narayan-yagya-on-makar-sankranti-2027-1
   - content: OPTIONAL array of paragraphs shown on the full post page.
              If you leave it out, the excerpt is shown.
   - date:    "YYYY-MM-DD"
------------------------------------------------------------------- */
const posts = [
  {
    id: 1, category: "Shreeji Yagya Foundation", date: "2027-01-14",
    title: "Surya Narayan Yagya on Makar Sankranti 2027",
    excerpt: "Makar Sankranti is one of the most auspicious festivals in the Vedic tradition, celebrating the Sun God's transition into Makara Rashi (Capricorn). This sacred solar transition marks the beginning of Uttarayana, traditionally regarded as an auspicious period for spiritual practices, prayers, charity, and new beginnings.",
    // content: ["Paragraph 1...", "Paragraph 2..."],
    src: "https://res.cloudinary.com/v1o0fjlv/image/upload/v1797694199/Surya_Narayan_Yagya_Poster.webp", url: "https://shreejiyagyafoundation.com/",
  },
  {
    id: 2, category: "Shreeji Yagya Foundation", date: "2026-12-25",
    title: "Shri Raj Rajeshwari Tripura Sundari Maa",
    excerpt: "This special spiritual ceremony will be dedicated to Shri Raj Rajeshwari Tripura Sundari Maa, seeking Her divine blessings for peace, prosperity, happiness, and well-being.",
    src: "https://res.cloudinary.com/v1o0fjlv/image/upload/v1797407842/Lalita_Tripura_Sundari_Yagya_Celebration.webp", url: "https://shreejiyagyafoundation.com/",
  },
  {
    id: 2, category: "Shreeji Yagya Foundation", date: "",
    title: "श्रीमद् भागवत कथा",
    excerpt: "Shrimad Bhagwat Katha – A Divine Spiritual Discourse Experience the Divine Wisdom, Devotion & Spiritual Bliss of Shrimad Bhagwat Katha.",
    src: "https://res.cloudinary.com/v1o0fjlv/image/upload/v1797735149/%E0%A4%B6%E0%A5%8D%E0%A4%B0%E0%A5%80%E0%A4%AE%E0%A4%A6%E0%A5%8D_%E0%A4%AD%E0%A4%BE%E0%A4%97%E0%A4%B5%E0%A4%A4_%E0%A4%95%E0%A4%A5%E0%A4%BE__%E0%A4%AD%E0%A4%95%E0%A5%8D%E0%A4%A4%E0%A4%BF%E0%A4%AE%E0%A4%AF_%E0%A4%A6%E0%A4%BF%E0%A4%B5%E0%A5%8D%E0%A4%AF_%E0%A4%86%E0%A4%AF%E0%A5%8B%E0%A4%9C%E0%A4%A8.webp",
  },
];

// Category chips (same order as your site). Extra ones are kept even with no posts yet.
const EXTRA_CATEGORIES = [
  "About us",
  "Athak Technology",
  "Automatic Roti / Chapati Making Machine",
  "Automatic Roti Making Machine",
  "Besan Mixing Machine",
];

const BOOKING_EMAIL = "shreejiyagyafoundation@gmail.com"; // address that receives booking requests
const PER_PAGE = 12;
const POST_PREFIX = "/"; // every post URL = page URL + #/post/<slug>

const formatDate = (iso) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

const slugify = (s) =>
  s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

// Unique slug for each post (custom slug wins, otherwise title + id)
const slugOf = (p) => p.slug || `${slugify(p.title)}-${p.id}`;
const linkOf = (p) => POST_PREFIX + slugOf(p);

const bookByEmail = (post) => {
  const subject = `Booking Request: ${post.title}`;
  const body =
    `Namaste,\n\nI would like to book: ${post.title}\n` +
    `Date: ${formatDate(post.date)}\n\nName:\nPhone:\nCity:\n\nThank you.`;
  window.location.href =
    `mailto:${BOOKING_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};

const css = `
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');

.bl-wrap, .bl-wrap * { box-sizing: border-box; }
.bl-wrap {
  --green: #FF7722;
  --gold: #f0b429;
  --gold-text: #b8860b;
  width: 100%;
  padding: clamp(24px, 5vw, 56px) clamp(12px, 3vw, 32px) 70px;
  font-family: 'Poppins', system-ui, sans-serif;
  color: #1c2a22;
  background-color: #f4f6f3;
  background-image:
    radial-gradient(circle at 5% 4%, #0a3d2224, transparent 36%),
    radial-gradient(circle at 96% 38%, #f0b4292a, transparent 34%),
    radial-gradient(circle at 10% 96%, #0a3d221c, transparent 36%),
    radial-gradient(#0a3d2112 1.2px, transparent 1.4px);
  background-size: 100% 100%, 100% 100%, 100% 100%, 24px 24px;
}

.bl-card {
  max-width: 1140px;
  margin: 0 auto;
  padding: clamp(18px, 4vw, 38px);
  background: #fff;
  border: 1px solid #e6e4d8;
  border-radius: 26px;
  box-shadow: 0 12px 40px #0a3d2217;
}

.bl-title { margin: 0 0 18px; color: var(--green); font-size: clamp(28px, 4.6vw, 46px); font-weight: 700; line-height: 1.2; }

.bl-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 22px; }
.bl-post {
  display: flex; flex-direction: column; overflow: hidden;
  background: #fff; border: 1px solid #e4e8e5; border-radius: 20px;
  box-shadow: 0 4px 16px #0a3d2212; transition: transform .2s, box-shadow .2s;
}
.bl-post:hover { transform: translateY(-4px); box-shadow: 0 12px 28px #0a3d2224; }
.bl-img { aspect-ratio: 4 / 3; background: linear-gradient(135deg, #E05318, #FF7722); }
.bl-img img { display: block; width: 100%; height: 100%; object-fit: cover; }
.bl-img a { display: block; height: 100%; }
.bl-ph { display: flex; align-items: center; justify-content: center; height: 100%; font-size: 46px; opacity: .6; }
.bl-body { display: flex; flex: 1; flex-direction: column; padding: 16px 16px 18px; }
.bl-meta { margin-bottom: 8px; font-size: 12px; line-height: 1.7; color: #8a8f8c; }
.bl-cat { color: var(--gold-text); font-weight: 700; letter-spacing: .05em; text-transform: uppercase; }
.bl-ptitle { margin: 0 0 10px; font-size: 17.5px; font-weight: 700; line-height: 1.4; }
.bl-ptitle a { color: var(--green); text-decoration: none; }
.bl-ptitle a:hover { text-decoration: underline; }
.bl-excerpt {
  margin: 0 0 14px; color: #7a7f7c; font-size: 15px; line-height: 1.6;
  display: -webkit-box; -webkit-line-clamp: 4; -webkit-box-orient: vertical; overflow: hidden;
}

/* buttons (Book Now + Read More sit side by side) */
.bl-actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: auto; }
.bl-btn {
  display: inline-flex; align-items: center; justify-content: center;
  padding: 9px 18px; border-radius: 999px; border: 2px solid var(--green);
  font: 600 14px 'Poppins', sans-serif; line-height: 1.2; text-decoration: none; cursor: pointer;
  transition: background .2s, color .2s;
}
.bl-btn.fill { background: var(--green); color: #fff; }
.bl-btn.fill:hover { background: #E05318; border-color: #E05318; }
.bl-btn.line { background: #fff; color: var(--green); }
.bl-btn.line:hover { background: #fff3ea; }
.bl-btn.ghost { background: #fff; border-color: #d8dedb; color: #4b564f; }
.bl-btn.ghost:hover { border-color: var(--green); color: var(--green); }

.bl-empty { padding: 50px 0; text-align: center; color: #7a7f7c; font-size: 18px; }
.bl-loadwrap { margin-top: 30px; text-align: center; }
.bl-load {
  padding: 13px 32px; border: 0; border-radius: 999px; background: var(--green); color: #fff;
  font: 600 15px 'Poppins', sans-serif; cursor: pointer;
}
.bl-load:hover { background: #E05318; }

/* single post page */
.bl-single { max-width: 820px; margin: 0 auto; }
.bl-back { display: inline-block; margin-bottom: 20px; color: var(--green); font-weight: 600; text-decoration: none; }
.bl-back:hover { text-decoration: underline; }
.bl-single h1 { margin: 6px 0 18px; color: var(--green); font-size: clamp(26px, 4.2vw, 40px); line-height: 1.25; }
.bl-single-img { width: 100%; border-radius: 18px; margin: 4px 0 22px; display: block; }
.bl-single p { color: #3d4741; font-size: clamp(16px, 2vw, 18px); line-height: 1.8; margin: 0 0 16px; }
.bl-single .bl-actions { margin-top: 26px; }

@media (max-width: 1024px) { .bl-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (max-width: 760px)  {
  .bl-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
  .bl-body { padding: 12px 12px 14px; }
  .bl-ptitle { font-size: 15px; }
  .bl-excerpt { font-size: 13.5px; -webkit-line-clamp: 3; }
  .bl-actions { gap: 8px; }
  .bl-btn { padding: 8px 14px; font-size: 13px; }
}
@media (max-width: 520px) {
  .bl-card { border-radius: 18px; }
  .bl-grid { grid-template-columns: minmax(0, 1fr); }
  .bl-ptitle { font-size: 17px; }
  .bl-excerpt { font-size: 15px; -webkit-line-clamp: 4; }
}
`;

/* Reads the current post slug from the URL hash (null = show the list) */
const readSlug = () => {
  const h = decodeURIComponent(window.location.hash || "");
  return h.startsWith(POST_PREFIX) ? h.slice(POST_PREFIX.length) : null;
};

export default function AthakBlog() {
  const [query] = useState("");
  const [category] = useState("All");
  const [shown, setShown] = useState(PER_PAGE);
  const [slug, setSlug] = useState(readSlug);
  const [copied, setCopied] = useState(false);

  // keep state in sync with the URL (back/forward buttons, shared links)
  useEffect(() => {
    const onHash = () => setSlug(readSlug());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const sorted = useMemo(() => [...posts].sort((a, b) => b.date.localeCompare(a.date)), []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sorted.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        (!q || (p.title + " " + p.excerpt + " " + p.category).toLowerCase().includes(q))
    );
  }, [sorted, query, category]);

  const visible = filtered.slice(0, shown);
  const current = slug ? posts.find((p) => slugOf(p) === slug) : null;

  // page title + scroll to top when a post opens/closes
  useEffect(() => {
    const base = "Shreeji Yagya Foundation – Vedic Blog & Spiritual Wisdom";
    document.title = current ? `${current.title} | Shreeji Yagya Foundation` : base;
    window.scrollTo({ top: 0 });
  }, [current]);

  const copyLink = async (p) => {
    const full = window.location.href.split("#")[0] + linkOf(p);
    try {
      await navigator.clipboard.writeText(full);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt("Copy this link:", full);
    }
  };

  /* ---------- Single post page ---------- */
  if (slug) {
    return (
      <section className="bl-wrap">
        <style>{css}</style>
        <div className="bl-card">
          <article className="bl-single">
            <a className="bl-back" href="#/">← Back to all posts</a>
            {current ? (
              <>
                <div className="bl-meta">
                  <span className="bl-cat">{current.category}</span> · {formatDate(current.date)}
                </div>
                <h1>{current.title}</h1>
                {current.src && <img className="bl-single-img" src={current.src} alt={current.title} />}
                {(current.content && current.content.length ? current.content : [current.excerpt]).map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
                <div className="bl-actions">
                  <button type="button" className="bl-btn fill" onClick={() => bookByEmail(current)}>
                    Book Now →
                  </button>
                  <button type="button" className="bl-btn ghost" onClick={() => copyLink(current)}>
                    {copied ? "Link copied ✓" : "Copy link"}
                  </button>
                </div>
              </>
            ) : (
              <div className="bl-empty">This post was not found.</div>
            )}
          </article>
        </div>
      </section>
    );
  }

  /* ---------- Blog list ---------- */
  return (
    <section className="bl-wrap">
      <style>{css}</style>
      <div className="bl-card">
        <h1 className="bl-title">Shreeji Yagya Foundation – Vedic Blog & Spiritual Wisdom</h1>

        {visible.length ? (
          <div className="bl-grid">
            {visible.map((p) => (
              <article className="bl-post" key={p.id}>
                <div className="bl-img">
                  <a href={linkOf(p)} aria-label={p.title}>
                    {p.src ? <img src={p.src} alt={p.title} loading="lazy" /> : <div className="bl-ph">📰</div>}
                  </a>
                </div>
                <div className="bl-body">
                  <div className="bl-meta">
                    <span className="bl-cat">{p.category}</span> · {formatDate(p.date)}
                  </div>
                  <h3 className="bl-ptitle"><a href={linkOf(p)}>{p.title}</a></h3>
                  <p className="bl-excerpt">{p.excerpt}</p>
                  <div className="bl-actions">
                    <button type="button" className="bl-btn fill" onClick={() => bookByEmail(p)}>
                      Book Now →
                    </button>
                    {/* <a className="bl-btn line" href={linkOf(p)}>Read More</a> */}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="bl-empty">No posts found.</div>
        )}

        {filtered.length > shown && (
          <div className="bl-loadwrap">
            <button className="bl-load" onClick={() => setShown((n) => n + PER_PAGE)}>Load more</button>
          </div>
        )}
      </div>
    </section>
  );
}