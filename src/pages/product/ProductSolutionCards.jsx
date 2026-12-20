import { useMemo, useState } from "react";

/* ------------------------------------------------------------------
   PRODUCT DATA
   - slug: unique path of the "View Detail" button, e.g. /products/s300-eco
   - url: full website link of the product (used when DETAIL_BASE = "")
   - src: image of this card (each product has its own file). Put the photos in
     public/images/products/ with these names, or paste full image URLs.
     If a file is missing, a ⚙️ placeholder shows.
   - options: optional size/model list for the dropdown. Each option needs
     its own price; add more rows as needed.
   - Add all 65 machines here in the same format; search, category chips
     and pagination update automatically.
------------------------------------------------------------------- */
export const products = [

  { id: 1, url: "/royal-amrit-sanjivni-yagya", category: "Shreeji Yagya Foundation", name: "Supar Amrit Sanjivni Health Yagya", price: 2500, slug: "/royal-amrit-sanjivni-yagya", src: "https://res.cloudinary.com/v1o0fjlv/image/upload/v1797443611/94_1.webp" },
  { id: 2, url: "/planetary-yagya", category: "Shreeji Yagya Foundation", name: "Planetary Yagya", price: 108, slug: "/planetary-yagya", src: "https://res.cloudinary.com/v1o0fjlv/image/upload/v1797445312/kd.webp" },
  { id: 3, url: "/travel-protection-yagya", category: "Shreeji Yagya Foundation", name: "Travel Protection Yagya", price: 75, slug: "/travel-protection-yagya", src: "https://res.cloudinary.com/v1o0fjlv/image/upload/v1797446220/Travel_Protection_Yagya.jxl" },
  { id: 4, url: "/birthday-yagya", category: "Shreeji Yagya Foundation", name: "Birth Chart Reading & Planetary Yagya", price: 151, slug: "/birthday-yagya", src: "https://res.cloudinary.com/v1o0fjlv/image/upload/v1797446726/102k.webp" },
  { id: 5, url: "/royal-amrit-sanjivni-yagya", category: "Shreeji Yagya Foundation", name: "Health Yagyas", price: 575, slug: "/royal-amrit-sanjivni-yagya", src: "https://res.cloudinary.com/v1o0fjlv/image/upload/v1797447728/sri-chakra-daily-yagyas-1.webp" },
  { id: 6, url: "/business-success-yagya", category: "Shreeji Yagya Foundation", name: "Business Success & Wealth Yagyas", price: 575, slug: "/business-success-yagya", src: "https://res.cloudinary.com/v1o0fjlv/image/upload/v1797448197/88.webp" },
  { id: 7, url: "/daily-yagya-program", category: "Shreeji Yagya Foundation", name: "Daily Yagya Program", price: 1050, slug: "/daily-yagya-program", src: "https://res.cloudinary.com/v1o0fjlv/image/upload/v1797448255/joiu.jpg" },
  { id: 8, url: "/rich-yagyas", category: "Shreeji Yagya Foundation", name: "Rich Yagyas", price: 151, slug: "/rich-yagyas", src: "https://res.cloudinary.com/v1o0fjlv/image/upload/v1796898486/gks20.webp" },
  { id: 9, url: "/baglamukhi-royal-yagya", category: "Shreeji Yagya Foundation", name: "Baglamukhi Royal Yagya", price: 501, slug: "/baglamukhi-royal-yagya", src: "https://res.cloudinary.com/v1o0fjlv/image/upload/v1796898767/kjgh11.webp" },
  { id: 10, url: "/mahamrityunjay-royal-yagya", category: "Shreeji Yagya Foundation", name: "Mahamrityunjay Royal Yagya", price: 108, slug: "/mahamrityunjay-royal-yagya", src: "https://res.cloudinary.com/v1o0fjlv/image/upload/v1797407379/98.webp" },
  { id: 11, url: "/shri-mahaG-ganesh-royal-yagya", category: "Shreeji Yagya Foundation", name: "Shri Maha Ganesh Royal Yagya", price: 4600, slug: "/shri-mahaG-ganesh-royal-yagya", src: "https://res.cloudinary.com/v1o0fjlv/image/upload/v1797448393/Life_Transition_Yagyas.jpg" },
  { id: 12, url: "/super-agatya-krit-yagya", category: "Shreeji Yagya Foundation", name: "Super Agatya Krit Maha Lakshmi Wealth Yagya", price: 25, slug: "/super-agatya-krit-yagya", src: "https://res.cloudinary.com/v1o0fjlv/image/upload/v1796883735/Mystical_Vedic_Astrology_Sanctuary_1.webp" },
  { id: 13, url: "/vastu-yagya", category: "Shreeji Yagya Foundation", name: "Vastu Yagya", price: 108, slug: "/vastu-yagya", src: "https://res.cloudinary.com/v1o0fjlv/image/upload/v1796897109/Colorful_Hindu_Havan_Ceremony_Under_a_Festive_Canopy_1.webp" },
  { id: 14, url: "/birthday-special-ayushshuktam-yagya", category: "Shreeji Yagya Foundation", name: "Birthday Special Ayushshuktam Yagya & Rudrabhishek", price: 151, slug: "/birthday-special-ayushshuktam-yagya", src: "https://res.cloudinary.com/v1o0fjlv/image/upload/v1796897447/Vibrant_Hindu_Puja_Thali_Offerings_1.webp" },
  { id: 15, url: "/vedic-muhurta", category: "Shreeji Yagya Foundation", name: "Vedic Jyotish Muhurta Consultation", price: 81, slug: "/vedic-muhurta", src: "https://res.cloudinary.com/v1o0fjlv/image/upload/v1796898239/tej60.webp" },



  // { id: 16, url: "/birthday-yagya", category: "Shreeji Yagya Foundation", name: "Yagyas for Life Transition", price: 151, slug: "/birthday-yagya", src: "https://res.cloudinary.com/v1o0fjlv/image/upload/v1796899024/lkjhom.webp" },
  // { id: 17, url: "/birthday-yagya", category: "Shreeji Yagya Foundation", name: "Special Intention Yagyas and Vedic Holidays", price: 101, slug: "/birthday-yagya", src: "https://res.cloudinary.com/v1o0fjlv/image/upload/v1797443116/99_1.webp" },
  // { id: 18, url: "/birthday-yagya", category: "Shreeji Yagya Foundation", name: "Super Royal Maha Lakshmi Wealth Yagya", price: 2500, slug: "/birthday-yagya", src: "https://res.cloudinary.com/v1o0fjlv/image/upload/v1797356417/maa.webp" },
  // { id: 19, url: "/birthday-yagya", category: "Shreeji Yagya Foundation", name: "Auspicious Muhurta for Property, Land, House Construction & Gold Investments", price: 2500, slug: "/birthday-yagya", src: "https://res.cloudinary.com/v1o0fjlv/image/upload/v1797513859/September_2027_Property_Purchase_g8tul0.jpg" },
  // { id: 20, url: "/birthday-yagya", category: "Shreeji Yagya Foundation", name: "Birth Chart Analysis (Reading)", price: 151, slug: "/birthday-yagya", src: "https://res.cloudinary.com/v1o0fjlv/image/upload/v1797447029/Birth_Chart_Analysis_Reading.webp" },
  // { id: 21, url: "/birthday-yagya", category: "Shreeji Yagya Foundation", name: "Vedic Holiday and Special Intention Yagyas", price: 108, slug: "/birthday-yagya", src: "https://res.cloudinary.com/v1o0fjlv/image/upload/v1797447854/Vedic_Holiday_and_Special_Intention_Yagyas.webp" },

  // {
  //   id: 7, url: "https://www.athaktechnology.com/2026/10/drum-type-dough-kneading-machine-atta-kneader.html", category: "Shreeji Yagya Foundation", name: "Drum Type Dough Kneading Machine", slug: "drum-dough-kneader", src: "/images/products/drum-dough-kneader.jpg",
  //   options: [{ label: "7 Kg – 0.75 HP", price: 24200 }],
  // },
  // {
  //   id: 8, url: "https://www.athaktechnology.com/2026/10/flour-kneading-machine-ms-stand-atta-kneader-price.html", category: "Shreeji Yagya Foundation", name: "Flour Kneading Machine (MS Stand)", slug: "flour-kneader-ms-stand", src: "/images/products/flour-kneader-ms-stand.jpg",
  //   options: [{ label: "5 Kg – 0.5 HP", price: 18000 }],
  // },
  // {
  //   id: 9, url: "https://www.athaktechnology.com/2026/10/flour-kneading-machine-stainless-steel-body.html", category: "Shreeji Yagya Foundation", name: "Flour Kneading Machine (Stainless Steel Body)", slug: "flour-kneader-ss-body", src: "/images/products/flour-kneader-ss-body.jpg",
  //   options: [{ label: "2 Kg – 0.25 HP", price: 8800 }],
  // },

];

const PER_PAGE = 12;

// "View Detail →" opens  DETAIL_BASE + "/" + slug  (e.g. /products/s300-eco).
// Set DETAIL_BASE = "" to use each product's full website link (url) instead.
const DETAIL_BASE = "";
const detailHref = (p) => (DETAIL_BASE ? `${DETAIL_BASE}/${p.slug}` : p.url);
const WHATSAPP_NUMBER = "919621215156";
// const inr = (n) => "₹" + n.toLocaleString("en-IN");
const inr = (n) => "$" + n.toLocaleString("en-US");

function pageList(current, total) {
  if (total <= 6) return Array.from({ length: total }, (_, i) => i + 1);
  const set = new Set([1, 2, total, current - 1, current, current + 1]);
  const nums = [...set].filter((n) => n >= 1 && n <= total).sort((a, b) => a - b);
  const out = [];
  nums.forEach((n, i) => {
    if (i && n - nums[i - 1] > 1) out.push("…" + n);
    out.push(n);
  });
  return out;
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');

.pr-wrap, .pr-wrap * { box-sizing: border-box; }
.pr-wrap {
  --green: linear-gradient(90deg, #FF7722, #E05318);
  --gold: #E05318;
  --gold-text: #FF7722;
  --red: #E05318;
  width: 100%;
  padding: clamp(36px, 6vw, 72px) clamp(14px, 3vw, 32px) 80px;
  font-family: 'Poppins', system-ui, sans-serif;
  color: #1c2a22;
  background-color: #f4f6f3;
  background-image:
    radial-gradient(circle at 5% 4%, #0a3d2222, transparent 36%),
    radial-gradient(circle at 96% 40%, #f0b4291f, transparent 34%),
    radial-gradient(circle at 10% 95%, #0a3d221c, transparent 36%),
    radial-gradient(#0a3d2112 1.2px, transparent 1.4px);
  background-size: 100% 100%, 100% 100%, 100% 100%, 24px 24px;
}
.pr-inner { max-width: 1140px; margin: 0 auto; }

.pr-title { margin: 0; text-align: center; color: var(--green); font-size: clamp(30px, 5vw, 42px); font-weight: 700; }
.pr-bar { width: 70px; height: 4px; margin: 14px auto 18px; border-radius: 4px; background: var(--gold); }
.pr-sub { max-width: 520px; margin: 0 auto 32px; text-align: center; color: #7a7f7c; font-size: 17px; line-height: 1.6; }

.pr-search { position: relative; margin-bottom: 18px; }
.pr-search span { position: absolute; left: 20px; top: 50%; transform: translateY(-50%); font-size: 18px; }
.pr-search input {
  width: 100%; padding: 15px 22px 15px 52px;
  border: 2px solid #d8dedb; border-radius: 999px; background: #fff;
  font: 400 17px 'Poppins', sans-serif; color: inherit; outline: none;
}
.pr-search input:focus { border-color: var(--green); box-shadow: 0 0 0 3px #0a3d2222; }

.pr-chips {
  display: flex; gap: 10px; padding: 4px 2px 12px; margin-bottom: 20px;
  overflow-x: auto; scrollbar-color: #9aa3a0 #eef0ee; scrollbar-width: thin;
}
.pr-chip {
  flex: 0 0 auto; padding: 9px 18px; border: 2px solid #d8dedb; border-radius: 999px;
  background: #fff; color: var(--green); font: 600 15px 'Poppins', sans-serif; cursor: pointer; white-space: nowrap;
}
.pr-chip:hover { border-color: var(--green); }
.pr-chip.on { background: var(--green); border-color: var(--green); color: #fff; }

.pr-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 24px; }
.pr-card {
  display: flex; flex-direction: column; overflow: hidden;
  background: #fff; border-radius: 20px; box-shadow: 0 4px 16px #0a3d2214;
  transition: transform .2s, box-shadow .2s;
}
.pr-card:hover { transform: translateY(-4px); box-shadow: 0 12px 28px #0a3d2226; }
.pr-img {
  display: flex; align-items: center; justify-content: center;
  aspect-ratio: 1 / 1; padding: 14px;
  background: radial-gradient(circle at 50% 40%, #fff, #e3e9e6);
}
.pr-img img { width: 100%; height: 100%; object-fit: contain; }
.pr-ph { font-size: 54px; opacity: .45; }
.pr-body { display: flex; flex: 1; flex-direction: column; padding: 14px 14px 16px; }
.pr-cat { color: var(--gold-text); font-size: 11.5px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; }
.pr-name { margin: 6px 0 10px; color: var(--green); font-size: 16.5px; font-weight: 600; line-height: 1.4; }
.pr-select {
  width: 100%; margin-bottom: 10px; padding: 9px 12px;
  border: 2px solid #d8dedb; border-radius: 12px; background: #fff;
  font: 500 14px 'Poppins', sans-serif; color: #1c2a22;
}
.pr-price { margin-top: auto; padding: 6px 0 12px; color: var(--red); font-size: 22px; font-weight: 700; }
.pr-actions { display: flex; flex-wrap: wrap; gap: 8px; }
.pr-actions > * { flex: 1 1 110px; white-space: nowrap; }
.pr-view {
  display: block; padding: 11px 8px; border: 2px solid var(--green); border-radius: 999px;
  background: #fff; color: var(--green); text-align: center; text-decoration: none;
  font: 600 14px 'Poppins', sans-serif;
}
.pr-view:hover { background: linear-gradient(90deg, #FF7722, #E05318); border-color: var(--gold); color: #1c2a22; }
.pr-add {
  padding: 13px 8px; border: 0; border-radius: 999px;
  background: var(--green); color: #fff; font: 600 14px 'Poppins', sans-serif; cursor: pointer;
}
.pr-add:hover { background: linear-gradient(90deg, #E05318, #FF7722); }

.pr-empty { padding: 50px 0; text-align: center; color: #7a7f7c; font-size: 18px; }

.pr-pages { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 10px; margin-top: 36px; }
.pr-pg {
  min-width: 42px; height: 42px; padding: 0 14px; border: 2px solid #d8dedb; border-radius: 999px;
  background: #fff; color: var(--green); font: 600 15px 'Poppins', sans-serif; cursor: pointer;
}
.pr-pg.on { background: var(--green); border-color: var(--green); color: #fff; }
.pr-pg.next { background: var(--gold); border-color: var(--gold); color: #1c2a22; }
.pr-pg:disabled { opacity: .45; cursor: default; }
.pr-dots { color: #7a7f7c; }
.pr-count { margin-top: 12px; text-align: center; color: #7a7f7c; font-size: 14.5px; }

.pr-cart {
  position: fixed; left: 50%; bottom: 78px; z-index: 20; transform: translateX(-50%);
  display: flex; align-items: center; gap: 14px; max-width: calc(100% - 24px);
  padding: 10px 12px 10px 20px; border-radius: 999px;
  background: var(--green); color: #fff; box-shadow: 0 10px 30px #0006; font-size: 15px;
}
.pr-cart a {
  padding: 10px 18px; border-radius: 999px; background: #25d366; color: #fff;
  font-weight: 700; text-decoration: none; white-space: nowrap;
}
.pr-cart button { border: 0; background: none; color: #ffffffb0; font-size: 13px; cursor: pointer; text-decoration: underline; }

@media (max-width: 1024px) { .pr-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (max-width: 760px)  { .pr-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; } }
@media (max-width: 760px) {
  .pr-grid { gap: 12px; }
  .pr-img { padding: 8px; }
  .pr-body { padding: 10px 10px 12px; }
  .pr-cat { font-size: 10px; }
  .pr-name { margin: 4px 0 8px; font-size: 13.5px; }
  .pr-select { padding: 7px 8px; font-size: 12.5px; }
  .pr-price { padding: 2px 0 10px; font-size: 17px; }
  .pr-actions { flex-direction: column; }
  .pr-actions > * { flex: 0 0 auto; width: 100%; }
  .pr-add, .pr-view { padding: 10px 6px; font-size: 13px; }
}
@media (max-width: 460px) {
  .pr-sub { font-size: 15px; }
  .pr-wrap { padding-left: 10px; padding-right: 10px; }
  .pr-cart { flex-wrap: wrap; justify-content: center; border-radius: 22px; }
}
`;

function ProductCard({ product, onAdd }) {
  const [optIdx, setOptIdx] = useState(0);
  const [broken, setBroken] = useState(false);
  const opt = product.options?.[optIdx];
  const price = opt ? opt.price : product.price;

  return (
    <article className="pr-card">
      <div className="pr-img">
        {product.src && !broken ? (
          <img src={product.src} alt={product.name} loading="lazy" onError={() => setBroken(true)} />
        ) : (
          <span className="pr-ph">⚙️</span>
        )}
      </div>
      <div className="pr-body">
        <span className="pr-cat">{product.category}</span>
        <h3 className="pr-name">{product.name}</h3>
        {product.options && (
          <select
            className="pr-select"
            value={optIdx}
            onChange={(e) => setOptIdx(Number(e.target.value))}
            aria-label="Choose size"
          >
            {product.options.map((o, i) => (
              <option key={o.label} value={i}>{o.label}</option>
            ))}
          </select>
        )}
        {/* <div className="pr-price">{inr(price)}</div> */}
        <div className="pr-actions">
          <button
            style={{ color: "black" }}
            className="pr-add"
            onClick={() => onAdd({ key: product.id + (opt?.label || ""), name: product.name + (opt ? ` (${opt.label})` : ""), price })}
          >
            🛒 Add to Cart
          </button>
          <a
            className="pr-view"
            href={detailHref(product)}
            {...(DETAIL_BASE ? {} : { target: "_blank", rel: "noreferrer" })}
          >
            View Detail →
          </a>
        </div>
      </div>
    </article>
  );
}

export default function AthakProducts() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [page, setPage] = useState(1);
  const [cart, setCart] = useState([]);

  const categories = useMemo(
    () => ["All", ...[...new Set(products.map((p) => p.category))].sort()],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        (!q || (p.name + " " + p.category).toLowerCase().includes(q))
    );
  }, [query, category]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const current = Math.min(page, totalPages);
  const start = (current - 1) * PER_PAGE;
  const visible = filtered.slice(start, start + PER_PAGE);

  const go = (n) => {
    setPage(n);
    document.getElementById("our-products")?.scrollIntoView({ behavior: "smooth" });
  };
  const addToCart = (item) =>
    setCart((c) => {
      const found = c.find((x) => x.key === item.key);
      return found ? c.map((x) => (x.key === item.key ? { ...x, qty: x.qty + 1 } : x)) : [...c, { ...item, qty: 1 }];
    });

  const count = cart.reduce((s, x) => s + x.qty, 0);
  const total = cart.reduce((s, x) => s + x.qty * x.price, 0);
  const orderText = encodeURIComponent(
    "Hi Pandit Gaurav Dwivedi,, I want to order:\n" +
    cart.map((x) => `- ${x.name} x${x.qty} (${inr(x.price)})`).join("\n") +
    `\nTotal: ${inr(total)}`
  );

  return (
    <section className="pr-wrap" id="our-products">
      <style>{css}</style>
      <div className="pr-inner">




        {visible.length ? (
          <div className="pr-grid">
            {visible.map((p) => (
              <ProductCard key={p.id} product={p} onAdd={addToCart} />
            ))}
          </div>
        ) : (
          <div className="pr-empty">No machines found.</div>
        )}

        {totalPages > 1 && (
          <div className="pr-pages">
            <button className="pr-pg" disabled={current === 1} onClick={() => go(current - 1)} style={{ color: "#E05318" }}>‹ Prev</button>
            {pageList(current, totalPages).map((n) =>
              typeof n === "string" ? (
                <span key={n} className="pr-dots">…</span>
              ) : (
                <button key={n} className={"pr-pg" + (n === current ? " on" : "")} onClick={() => go(n)}>{n}</button>
              )
            )}
            <button className="pr-pg next" disabled={current === totalPages} onClick={() => go(current + 1)} style={{ color: "white" }}>Next ›</button>
          </div>
        )}
        {filtered.length > 0 && (
          <div className="pr-count">
            Showing {start + 1}–{Math.min(start + PER_PAGE, filtered.length)} of {filtered.length} machines
          </div>
        )}
      </div>

      {count > 0 && (
        <div className="pr-cart">
          <span>🛒 {count} item{count > 1 ? "s" : ""} · <b>{inr(total)}</b></span>
          <a href="mailto:shreejiyagyafoundation@gmail.com" target="_blank">
            {/* <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${orderText}`} target="_blank" rel="noreferrer"> */}
            💬 Order on Email
          </a>
          <button onClick={() => setCart([])}>Clear</button>
        </div>
      )}
    </section>
  );
}