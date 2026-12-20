import { useMemo, useRef, useState } from "react";

/* ------------------------------------------------------------------
   SETTINGS
------------------------------------------------------------------- */
const WHATSAPP_NUMBER = "7024159599"; // <- put your WhatsApp number (country code + number)
const PER_PAGE = 4; // 4 cards per page x 40 products = pages 1 to 10

/* ------------------------------------------------------------------
   PRODUCTS  (every card has its OWN src)
   Put your images in:  public/images/products/
   or replace src with: import img from "./assets/xyz.webp"
   opts = dropdown variants (capacity / HP) with their own price
------------------------------------------------------------------- */
const P = (id, cat, name, price, src, opts) => ({ id, cat, name, price, src, opts });
const ROTI = "Production Machines";
const KNEAD = "Dough (Flour) Kneading";

const PRODUCTS = [
  // ---- Real products (from your site) ----
  P(1, ROTI, "2 Roller Noodle Making Machine", 95000, "https://res.cloudinary.com/dedml8dsw/image/upload/v1795437257/Manual_Noodle_Machine_Showcase_jr1i6a.webp"),
  P(2, ROTI, "Automatic 2 in One Bandage &AMP;AMP; Cotton Packing Machine",  320000, "https://res.cloudinary.com/dedml8dsw/image/upload/v1795437426/Blue_Industrial_Shrink_Tunnel_Machine_veuqts.webp"),
  P(3, ROTI, "Automatic Chapati Making Machine", 150000, "https://res.cloudinary.com/dedml8dsw/image/upload/v1795437060/Stainless_Steel_Industrial_Food_Machine_qxyukq.webp"),
  P(4, ROTI, "Automatic Papad Making Machine", 210000, "https://res.cloudinary.com/dedml8dsw/image/upload/v1795438448/Automatic_Papad_Making_Machine_Advertisement_1_1_lia5bb.webp"),
  P(5, ROTI, "Automatic Pasta Making Machine", 320000, "https://res.cloudinary.com/dedml8dsw/image/upload/v1795438926/Automatic_Pasta_Making_Machine_1_r13hyu.webp"),
  P(6, "Fencing Machines", "Fully Automatic Chain Link Fencing Machine", 1150000, "https://res.cloudinary.com/dedml8dsw/image/upload/v1795488368/Fully_Automatic_Chain_Link_Fencing_Machine_fpvsav.webp"),
  P(7, KNEAD, "Drum Type Dough Kneading Machine", 24200, "/images/products/drum-type-kneader.webp", [
    { label: "7 Kg – 0.75 HP", price: 24200 },
  ]),
  P(8, KNEAD, "Flour Kneading Machine (MS Stand)", 18000, "/images/products/kneader-ms-stand.webp", [
    { label: "5 Kg – 0.5 HP", price: 18000 },
  ]),
  P(9, KNEAD, "Flour Kneading Machine (Stainless Steel Body)", 8800, "/images/products/kneader-ss-body.webp", [
    { label: "2 Kg – 0.25 HP", price: 8800 },
  ]),
  // P(10, ROTI, "S1000 Pro – Production Machines", 290000, "/images/products/s1000-pro.webp"),
  // P(11, ROTI, "S2000 Pro – Production Machines", 490000, "/images/products/s2000-pro.webp"),
  P(12, "Roti Press Machine", "CP-1000 Pro – Automatic Roti Press Machine", 85000, "/images/products/cp-1000-pro.webp"),
  P(13, "Bandage Rolling Machines", "Bandage Rolling Machine", 271000, "https://res.cloudinary.com/dedml8dsw/image/upload/v1795440529/Bandage_Rolling_Machine_Advertisement_qdd77z.webp"),
  P(14, "Bandage Rolling Machines", "Surgical Bandage Rolling Machine", 170000, "https://res.cloudinary.com/dedml8dsw/image/upload/v1795443061/Surgical_Bandage_Rolling_Machine_Ad_1_pzcjqm.webp"),
  P(15, "Besan Mixing Machine", "Besan Mixing Machine (Flower Type)", 24300, "/images/products/besan-mixer.webp", [
    { label: "5 Kg – 0.5 HP", price: 24300 },
  ]),

  // ---- Placeholders: replace name / price / src with your real products ----
  P(16, "Decorticator Machines", "Chironji Seed Decorticator", 120000, "https://res.cloudinary.com/dedml8dsw/image/upload/v1795500643/Chironji_Seed_Decorticator_plu9aq.webp"),
  P(17, "Decorticator Machines", "Chironji Seed Decorticator Machine", 18000, "https://res.cloudinary.com/dedml8dsw/image/upload/v1795500643/Chironji_Seed_Decorticator_Machine_x6yltb.webp"),
  P(18, "Decorticator Machines", "Groundnut Decorticator Machine", 22000, "https://res.cloudinary.com/dedml8dsw/image/upload/v1795500643/Groundnut_Decorticator_Machine_Advertisement_uct317.webp"),
  P(19, "Filling Machines", "Automatic Liquid Form Fill Seal Machine", 32000, "https://res.cloudinary.com/dedml8dsw/image/upload/v1795507180/Automatic_Liquid_Packaging_Machine_g7cef5.webp"),
  P(20, "Filling Machines", "Granule Filling Machine", 41000, "https://res.cloudinary.com/dedml8dsw/image/upload/v1795507180/Granule_Filling_Machine_Showcase_u2txxt.webp"),
  P(21, "Filling Machines", "Liquid Filling Machine", 36000, "https://res.cloudinary.com/dedml8dsw/image/upload/v1795507180/Glossy_Liquid_Filling_Machine_Advertisement_xjanjd.webp"),
  P(22, "Grading Machines", "Destoner Cum Grader Machine", 21000, "/images/products/chutney-1.webp"),
  P(23, "Grading Machines", "Grain Cleaner Cum Grading Machine", 26000, "/images/products/chutney-2.webp"),
  P(24, "Grading Machines", "Grain/Seed Cleaning Cum Grading Machine", 34000, "/images/products/chutney-3.webp"),
  P(25, "Coating Pan Machine", "Coating Pan Machine (12 inch)", 28000, "/images/products/coating-pan-1.webp"),
  P(26, "Coating Pan Machine", "Coating Pan Machine (18 inch)", 38000, "/images/products/coating-pan-2.webp"),
  P(27, "Coating Pan Machine", "Coating Pan Machine (24 inch)", 52000, "/images/products/coating-pan-3.webp"),
  P(28, "Coconut Scraper", "Coconut Scraper (Table Top)", 9500, "/images/products/coconut-scraper-1.webp"),
  P(29, "Coconut Scraper", "Coconut Scraper (Commercial)", 14500, "/images/products/coconut-scraper-2.webp"),
  P(30, "Coconut Scraper", "Coconut Scraper (Heavy)", 19500, "/images/products/coconut-scraper-3.webp"),
  P(31, "Packaging Machines", "Automatic Chuna Packing Machine", 160000, "https://res.cloudinary.com/dedml8dsw/image/upload/v1795452130/Automatic_Chuna_Packing_Machine_Advertisement_wtcihx.webp"),
  P(32, "Packaging Machines", "Automatic Liquid Pouch Packing Machine", 160000, "https://res.cloudinary.com/dedml8dsw/image/upload/v1795452130/Automatic_Liquid_Pouch_Packing_Machine_jai2wh.webp"),
  P(33, "Packaging Machines", "Hydraulic Double Station Scrubber Packing Machine", 80000, "https://res.cloudinary.com/dedml8dsw/image/upload/v1795452123/Hydraulic_Double-Station_Scrubber_Packing_Machine_ddtngj.webp"),
  P(33, "Packaging Machines", "Liquid Pouch Packing Machine", 160000, "https://res.cloudinary.com/dedml8dsw/image/upload/v1795452125/Liquid_Pouch_Packing_Machine_Advertisement_now3gb.webp"),
  P(33, "Packaging Machines", "Manual Scrubber Packing Machine", 30000, "https://res.cloudinary.com/dedml8dsw/image/upload/v1795452136/Manual_Scrubber_Packing_Machine_Poster_xjfivf.webp"),
  P(34, "Sealing Machines", "5kg Continuous Band Sealer Machine", 32000, "https://res.cloudinary.com/dedml8dsw/image/upload/v1795506438/5kg_Continuous_Band_Sealer_Showcase_t7s18l.webp"),
  P(35, "Sealing Machines", "Cap Sealing Machine",  40000, "https://res.cloudinary.com/dedml8dsw/image/upload/v1795506436/High-Quality_Cap_Sealing_Machine_xtjccx.webp"),
  // P(36, "Deep Fryer", "Deep Fryer (Heavy Duty)", 24000, "/images/products/deep-fryer-3.webp"),
  P(37, "Pulverizer Machines", "Blower Type Masala Pulverizer Machine", 45000, "https://res.cloudinary.com/dedml8dsw/image/upload/v1795501437/Blower-Type_Masala_Pulverizer_Advertisement_elrpvw.webp"),
  P(38, "Pulverizer Machines", "Chaff Cutter Cum Pulverizer", 31000, "https://res.cloudinary.com/dedml8dsw/image/upload/v1795501437/Chaff_Cutter_Cum_Pulverizer_Poster_eeyoky.webp"),
  P(38, "Pulverizer Machines", "Double Chamber Pulverizer Machine", 130000, "https://res.cloudinary.com/dedml8dsw/image/upload/v1795501871/Double_Chamber_Pulverizer_Machine_Poster_fhczqq.webp"),
  P(38, "Pulverizer Machines", "Masala Pulverizer Machine", 26000, "https://res.cloudinary.com/dedml8dsw/image/upload/v1795501871/Masala_Pulverizer_Machine_Advertisement_pszdhv.webp"),
  P(39, "Cutting Machines", "Bandage Cutting Machine", 100000, "https://res.cloudinary.com/dedml8dsw/image/upload/v1795495870/Bandage_Cutting_Machine_Poster_pyjaj8.webp"),
  P(40, "Cutting Machines", "Cotton Roll Cutting Machine", 100000, "https://res.cloudinary.com/dedml8dsw/image/upload/v1795495871/Cotton_Roll_Cutting_Machine_Ad_vnxndu.webp"),
  P(41, "Cutting Machines", "Electric Chaff Cutter Machine", 19000, "https://res.cloudinary.com/dedml8dsw/image/upload/v1795495871/Electric_Chaff_Cutter_Advertisement_twhr6i.webp"),
  P(42, "Cutting Machines", "Semi Automatic Supari Chips Cutting Machine", 92000, "https://res.cloudinary.com/dedml8dsw/image/upload/v1795495871/Semi_Automatic_Supari_Chips_Cutter_Ad_qxq2ib.webp"),
];

const CATEGORIES = ["All", ...Array.from(new Set(PRODUCTS.map((p) => p.cat))).sort()];
const rupee = (n) => "₹" + n.toLocaleString("en-IN");
const FALLBACK =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400'><rect width='100%' height='100%' fill='#e4ebe6'/><text x='50%' y='50%' text-anchor='middle' fill='#7a8f82' font-family='sans-serif' font-size='20'>Add image</text></svg>`
  );

/* ------------------------------------------------------------------
   COMPONENT
------------------------------------------------------------------- */
export default function OurProducts() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("All");
  const [page, setPage] = useState(1);
  const [variant, setVariant] = useState({}); // {productId: optionIndex}
  const [cart, setCart] = useState({}); // {key: {name, price, qty}}
  const topRef = useRef(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter(
      (p) => (cat === "All" || p.cat === cat) && (!q || (p.name + p.cat).toLowerCase().includes(q))
    );
  }, [query, cat]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const current = Math.min(page, totalPages);
  const start = (current - 1) * PER_PAGE;
  const visible = filtered.slice(start, start + PER_PAGE);

  const goTo = (n) => {
    setPage(Math.min(Math.max(1, n), totalPages));
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const priceOf = (p) => (p.opts ? p.opts[variant[p.id] ?? 0].price : p.price);
  const nameOf = (p) => (p.opts ? `${p.name} (${p.opts[variant[p.id] ?? 0].label})` : p.name);

  const addToCart = (p) => {
    const key = `${p.id}-${variant[p.id] ?? 0}`;
    setCart((c) => ({
      ...c,
      [key]: { name: nameOf(p), price: priceOf(p), qty: (c[key]?.qty || 0) + 1 },
    }));
  };
  const changeQty = (key, d) =>
    setCart((c) => {
      const qty = c[key].qty + d;
      const next = { ...c };
      if (qty <= 0) delete next[key];
      else next[key] = { ...c[key], qty };
      return next;
    });

  const items = Object.entries(cart);
  const count = items.reduce((s, [, i]) => s + i.qty, 0);
  const total = items.reduce((s, [, i]) => s + i.qty * i.price, 0);

  const sendWhatsApp = () => {
    const lines = items.map(([, i], n) => `${n + 1}. ${i.name} x ${i.qty} = ${rupee(i.qty * i.price)}`);
    const msg = `Hello, I want to order:\n${lines.join("\n")}\n\nTotal: ${rupee(total)}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <section className="op" ref={topRef}>
      <style>{CSS}</style>

      <div className="op-wrap">
        <h2 className="op-title" style={{color:"#1c0d48"}}>Our Products</h2>
        <span className="op-bar" style={{background:"#d9213f"}} />
        <p className="op-sub">Browse Our Machines & Explore Prices!</p>

        {/* <div className="op-search">
          <span aria-hidden>🔍</span>
          <input
            type="search"
            placeholder="Search machines..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
          />
        </div> */}

        <div className="op-chips" role="tablist">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={cat === c}
              className={"op-chip" + (cat === c ? " on" : "")}
              onClick={() => {
                setCat(c);
                setPage(1);
              }}
            >
              {c}
            </button>
          ))}
        </div>

        {visible.length === 0 ? (
          <p className="op-empty">No machines found. Try a different search or category.</p>
        ) : (
          <div className="op-grid">
            {visible.map((p) => (
              <article className="op-card" key={p.id}>
                <div className="op-img">
                  <img
                    src={p.src}
                    alt={p.name}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = FALLBACK;
                    }}
                  />
                </div>
                <div className="op-body">
                  <div className="op-cat" style={{color:"#d9213f"}}>{p.cat}</div>
                  <h3 className="op-name" style={{color:"#00008B"}}>{p.name}</h3>
                  <div className="op-sel">
                    {p.opts && (
                      <select
                        value={variant[p.id] ?? 0}
                        onChange={(e) => setVariant({ ...variant, [p.id]: Number(e.target.value) })}
                        aria-label="Choose capacity"
                      >
                        {p.opts.map((o, i) => (
                          <option key={o.label} value={i}>
                            {o.label}
                          </option>
                        ))}
                      </select>
                    )}
                  </div>
                  <div className="op-price" style={{color:"#00008B"}}>{rupee(priceOf(p))}</div>
                  <button className="op-add" style={{background:"#00008B"}} onClick={() => addToCart(p)}>
                    🛒 Add to Cart
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Pagination: ‹ Prev  1 2 3 ... 10  Next › */}
        <nav className="op-pager" aria-label="Product pages">
          <button className="op-pg nav" disabled={current === 1} onClick={() => goTo(current - 1)}>
            ‹ Prev
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              className={"op-pg" + (n === current ? " on" : "")}
              aria-current={n === current ? "page" : undefined}
              onClick={() => goTo(n)}
            >
              {n}
            </button>
          ))}
          <button className="op-pg nav next" disabled={current === totalPages} onClick={() => goTo(current + 1)} style={{background:"#00008B", color:"white", borderColor:"white"}}>
            Next ›
          </button>
        </nav>
        <p className="op-count">
          Showing {filtered.length ? start + 1 : 0}–{Math.min(start + PER_PAGE, filtered.length)} of {filtered.length} machines
        </p>
      </div>

      {count > 0 && (
        <div className="op-cart">
          <div className="op-cart-list">
            {items.map(([key, i]) => (
              <div className="op-line" key={key}>
                <span className="op-line-name">{i.name}</span>
                <span className="op-qty">
                  <button onClick={() => changeQty(key, -1)} aria-label="Decrease">−</button>
                  {i.qty}
                  <button onClick={() => changeQty(key, 1)} aria-label="Increase">+</button>
                </span>
              </div>
            ))}
          </div>
          <button className="op-send" style={{background:"linear-gradient(90deg, #6d2fe0, #1d6fd8)", color:"white"}} onClick={sendWhatsApp} >
            Send order on WhatsApp · {count} item{count > 1 ? "s" : ""} · {rupee(total)}
          </button>
        </div>
      )}
    </section>
  );
}

/* ------------------------------------------------------------------
   STYLES  (4 cols desktop, 2 cols tablet AND mobile = dual products)
------------------------------------------------------------------- */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap');
.op{--g:#0b3d22;--gold:#e8b021;--red:#c62828;--bg:#eef3ef;--ink:#6b7280;
  font-family:'Poppins',system-ui,sans-serif;background:linear-gradient(180deg,#eef3ef 0%,#e2ece5 100%);
  padding:56px 16px 120px;box-sizing:border-box}
.op *{box-sizing:border-box}
.op-wrap{max-width:1180px;margin:0 auto}
.op-title{margin:0;text-align:center;color:var(--g);font-size:clamp(28px,5vw,44px);font-weight:800}
.op-bar{display:block;width:70px;height:4px;background:var(--gold);margin:12px auto 14px;border-radius:4px}
.op-sub{text-align:center;color:var(--ink);max-width:520px;margin:0 auto 28px;font-size:clamp(14px,2.4vw,17px)}
.op-search{display:flex;align-items:center;gap:10px;background:#fff;border:2px solid #cfe0d4;border-radius:999px;padding:12px 20px}
.op-search input{flex:1;border:0;outline:0;background:transparent;font:inherit;font-size:16px;color:#222;min-width:0}
.op-search:focus-within{border-color:var(--g)}
.op-chips{display:flex;gap:10px;overflow-x:auto;padding:16px 2px 12px;scrollbar-width:thin;-webkit-overflow-scrolling:touch}
.op-chip{flex:0 0 auto;font:600 14px 'Poppins',sans-serif;color:var(--g);background:#fff;border:2px solid #cfe0d4;
  border-radius:999px;padding:8px 18px;cursor:pointer;white-space:nowrap;transition:.2s}
.op-chip:hover{border-color:var(--g)}
.op-chip.on{background:var(--g);color:#fff;border-color:var(--g)}
.op-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:24px;margin-top:12px}
.op-card{background:#fff;border-radius:18px;overflow:hidden;display:flex;flex-direction:column;
  box-shadow:0 6px 18px rgba(11,61,34,.08);transition:transform .2s,box-shadow .2s}
.op-card:hover{transform:translateY(-4px);box-shadow:0 12px 26px rgba(11,61,34,.15)}
.op-img{aspect-ratio:1/1;background:radial-gradient(circle at 50% 40%,#f4f7f5,#d9e2dc)}
.op-img img{width:100%;height:100%;object-fit:contain;display:block}
.op-body{padding:16px;display:flex;flex-direction:column;flex:1}
.op-cat{color:#b8902a;font-size:11.5px;font-weight:700;letter-spacing:.06em;text-transform:uppercase}
.op-name{margin:6px 0 10px;color:var(--g);font-size:16px;font-weight:600;line-height:1.35;min-height:43px}
.op-sel{min-height:44px;margin-bottom:6px}
.op-sel select{width:100%;padding:9px 12px;border:2px solid #cfe0d4;border-radius:12px;font:600 14px 'Poppins',sans-serif;color:#222;background:#fff}
.op-price{color:var(--red);font-size:22px;font-weight:700;margin:auto 0 12px}
.op-add{border:0;cursor:pointer;background:var(--g);color:#fff;font:700 15px 'Poppins',sans-serif;
  padding:13px;border-radius:999px;transition:.2s}
.op-add:hover{background:#13633a}
.op-add:active{transform:scale(.97)}
.op-empty{text-align:center;color:var(--ink);padding:48px 0}
.op-pager{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:36px}
.op-pg{min-width:42px;height:42px;padding:0 14px;border-radius:999px;border:2px solid #cfe0d4;background:#fff;
  color:var(--g);font:700 15px 'Poppins',sans-serif;cursor:pointer;transition:.2s}
.op-pg:hover:not(:disabled){border-color:var(--g)}
.op-pg.on{background:var(--g);color:#fff;border-color:var(--g)}
.op-pg.next{background:var(--gold);border-color:var(--gold)}
.op-pg:disabled{opacity:.4;cursor:not-allowed}
.op-count{text-align:center;color:var(--ink);font-size:14px;margin:14px 0 0}
.op-cart{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);width:min(560px,calc(100% - 24px));
  background:#fff;border:2px solid var(--g);border-radius:20px;padding:12px;z-index:50;box-shadow:0 12px 30px rgba(0,0,0,.2)}
.op-cart-list{max-height:132px;overflow:auto;margin-bottom:10px}
.op-line{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:5px 2px;font-size:13px;color:#222}
.op-line-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.op-qty{display:flex;align-items:center;gap:8px;font-weight:700}
.op-qty button{width:26px;height:26px;border-radius:50%;border:1.5px solid var(--g);background:#fff;color:var(--g);font-weight:700;cursor:pointer}
.op-send{width:100%;border:0;border-radius:999px;background:#25d366;color:#053b1b;font:700 14px 'Poppins',sans-serif;padding:13px;cursor:pointer}

@media (max-width:991px){
  .op-grid{grid-template-columns:repeat(2,1fr);gap:18px}
}
@media (max-width:600px){
  .op{padding:36px 10px 130px}
  .op-grid{gap:10px}
  .op-card{border-radius:14px}
  .op-body{padding:10px}
  .op-cat{font-size:9.5px}
  .op-name{font-size:12.5px;min-height:34px;margin:4px 0 8px}
  .op-sel{min-height:36px}
  .op-sel select{padding:6px 8px;font-size:11.5px;border-radius:10px}
  .op-price{font-size:16px;margin-bottom:8px}
  .op-add{font-size:12.5px;padding:10px 6px}
  .op-chip{font-size:12.5px;padding:7px 14px}
  .op-pager{gap:6px}
  .op-pg{min-width:36px;height:36px;padding:0 8px;font-size:13px}
}
@media (prefers-reduced-motion:reduce){.op *{transition:none!important}}
`;
