import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { products } from "./AthakProducts";

const inr = (n) => "₹" + n.toLocaleString("en-IN");

const css = `
.pd-wrap { min-height: 70vh; padding: 40px 16px 80px; font-family: 'Poppins', system-ui, sans-serif; color: #1c2a22;
  background: #f4f6f3 radial-gradient(circle at 5% 4%, #0a3d2222, transparent 36%); }
.pd-in { max-width: 1000px; margin: 0 auto; }
.pd-back { display: inline-block; margin-bottom: 20px; color: #0a3d22; font-weight: 600; text-decoration: none; }
.pd-card { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; padding: 24px; background: #fff; border-radius: 24px; box-shadow: 0 8px 30px #0a3d2218; }
.pd-img { display: flex; align-items: center; justify-content: center; aspect-ratio: 1/1; border-radius: 18px;
  background: radial-gradient(circle at 50% 40%, #fff, #e3e9e6); }
.pd-img img { width: 100%; height: 100%; object-fit: contain; }
.pd-cat { color: #b8860b; font-size: 13px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; }
.pd-name { margin: 8px 0 16px; color: #0a3d22; font-size: clamp(24px, 4vw, 34px); line-height: 1.25; }
.pd-sel { padding: 10px 14px; margin-bottom: 16px; border: 2px solid #d8dedb; border-radius: 12px; font: 500 15px 'Poppins', sans-serif; }
.pd-price { margin-bottom: 20px; color: #d32323; font-size: 32px; font-weight: 700; }
.pd-btn { display: inline-block; margin: 0 10px 10px 0; padding: 13px 24px; border-radius: 999px; text-decoration: none; font-weight: 700; }
.pd-wa { background: #25d366; color: #fff; }
.pd-site { border: 2px solid #0a3d22; color: #0a3d22; }
@media (max-width: 760px) { .pd-card { grid-template-columns: 1fr; padding: 16px; } }
`;

export default function ProductDetail() {
  const { slug } = useParams();
  const product = products.find((p) => p.slug === slug);
  const [optIdx, setOptIdx] = useState(0);

  if (!product) {
    return (
      <div className="pd-wrap"><style>{css}</style>
        <div className="pd-in"><Link className="pd-back" to="/">← Back to products</Link><h2>Product not found</h2></div>
      </div>
    );
  }

  const opt = product.options?.[optIdx];
  const price = opt ? opt.price : product.price;
  const text = encodeURIComponent(
    `Hi Athak Technology, I want to know more about ${product.name}${opt ? ` (${opt.label})` : ""} – ${inr(price)}`
  );

  return (
    <div className="pd-wrap">
      <style>{css}</style>
      <div className="pd-in">
        <Link className="pd-back" to="/">← Back to products</Link>
        <div className="pd-card">
          <div className="pd-img"><img src={product.src} alt={product.name} onError={(e) => (e.currentTarget.style.display = "none")} /></div>
          <div>
            <div className="pd-cat">{product.category}</div>
            <h1 className="pd-name">{product.name}</h1>
            {product.options && (
              <select className="pd-sel" value={optIdx} onChange={(e) => setOptIdx(Number(e.target.value))}>
                {product.options.map((o, i) => <option key={o.label} value={i}>{o.label}</option>)}
              </select>
            )}
            <div className="pd-price">{inr(price)}</div>
            <a className="pd-btn pd-wa" href={`https://wa.me/919898662041?text=${text}`} target="_blank" rel="noreferrer">💬 Enquire on WhatsApp</a>
            <a className="pd-btn pd-site" href={product.url} target="_blank" rel="noreferrer">Full details on website →</a>
          </div>
        </div>
      </div>
    </div>
  );
}