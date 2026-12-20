import { useState } from "react";

// Replace everything in [brackets] and the empty strings with your real details.
const DATA = {
  // date: "[Publish date]",
  title: "About Super Agatya Krit Maha Lakshmi Wealth Yagya:",
  // subtitle: "Shreeji Yagya",
  image: "https://res.cloudinary.com/v1o0fjlv/image/upload/v1796883735/Mystical_Vedic_Astrology_Sanctuary_1.webp", // image URL
  video: "", // YouTube embed URL, e.g. https://www.youtube.com/embed/VIDEO_ID
  price: 1200, // number in US dollars; 0 shows "Price on request"
  priceNote: "Final price and arrangements will be confirmed on Email & WhatsApp.",
  whatsapp: "919621215156", // digits with country code, e.g. 91XXXXXXXXXX
  email: "shreejiyagyafoundation@gmail.com", // e.g. info@yourdomain.com
  intro: [
    // "[Introduce the Royal Amrit Sanjivni Yagya: what it is and who performs it.]",
    // "[Explain how it is performed and what the family or devotee needs to do.]",
  ],
  features: [
    ["Wealth & Abundance", "Seeks the divine blessings of Goddess Maha Lakshmi for wealth, abundance, and prosperity."],
    ["Financial Growth", " Offers prayers for financial stability, improved circumstances, and greater prosperity."],
    ["Business Success", "Invokes divine blessings for business development, expansion, and new opportunities."],
    ["Removal of Financial Obstacles", "Traditionally performed to seek divine grace during financial difficulties and challenging circumstances."],
    ["Good Fortune", "Seeks blessings for good fortune, happiness, success, and abundance in life."],
    ["Career & Professional Growth", " Offers prayers for career advancement, professional achievements, and new opportunities."],
    ["Wealth Preservation", "Seeks blessings for financial security, stability, and responsible wealth management."],
    ["Family Prosperity", "Invokes divine blessings for the happiness, financial well-being, and prosperity of the entire family."],
    ["Positive Energy & Harmony", "Creates a spiritually uplifting environment through sacred Vedic rituals and devotional practices."],
    ["Spiritual Growth", "Strengthens devotion, gratitude, faith, and connection with Goddess Maha Lakshmi."],
  ],
  specs: [
    ["Monthly Yagya ", "Package"],
    ["Duration", "30 Days (One Month)"],
    ["Pandits", "5 Dedicated Vedic Pandits"],
    ["Yagya Type", " Month-Long Royal Wealth Yagya"],
    ["Primary Deity", "Goddess Maha Lakshmi"],
    ["Purpose", "Wealth, Abundance, Prosperity & Financial Well-being"],
  ],
  audience: ["At Shreeji Yagya Foundation, we are dedicated to preserving authentic Vedic traditions and conducting sacred Yagyas with devotion, discipline, and spiritual dedication. Our ceremonies are performed with sincere prayers and traditional Vedic practices, helping individuals and families seek divine blessings for wealth, prosperity, financial stability, happiness, and spiritual well-being. We believe that faith, devotion, gratitude, and sacred Vedic rituals create a meaningful connection with the Divine."],
  // related: "Prayers for Good Health: Seeks divine blessings for health, vitality, and overall well-being.",
  faqs: [
    ["Prayers for Good Health:-", "Seeks divine blessings for health, vitality, and overall well-being."],
    ["Longevity and Vitality:-", "Traditionally performed with prayers for a long, healthy, and fulfilling life."],
    ["Mental Peace:-", "Encourages inner calmness, positivity, and emotional balance through sacred mantras and spiritual practices."],
    ["Spiritual Healing:", "Supports spiritual purification, devotion, and a deeper connection with divine energies."],
    ["Positive Environment:", "Creates a peaceful and spiritually uplifting atmosphere through Vedic chanting and sacred offerings."],
    ["Strength During Difficult Times:", "Offers spiritual support, hope, and strength during periods of health challenges."],
    ["Family Well-being:", "Seeks divine protection, harmony, and blessings for the health and happiness of family members."],
  ],
  about: "Invoking Divine Blessings for Health, Healing, Longevity & Spiritual Well-being.",
  tags: ["Royal Amrit Sanjivni Yagya", "Yagya"],
};

const CSS = `
.rasy{--green:#E05318;--gold:#f0b41e;--red:#E05318;background:#f4f7f6;padding:clamp(16px,5vw,64px) 16px;color:#333d3a;font-family:Poppins,system-ui,sans-serif;line-height:1.75}
.rasy *{box-sizing:border-box}
.rasy article{max-width:1138px;margin:auto;background:#fff;border:1px solid #e3e8e6;border-radius:20px;padding:clamp(18px,4vw,40px);box-shadow:0 8px 30px rgba(7,61,34,.06)}
.rasy h1,.rasy h2,.rasy h3{color:#E05318;line-height:1.35}
.rasy h1{font-size:clamp(1.5rem,4vw,2.4rem);margin:6px 0 20px}
.rasy h2{font-size:clamp(1.25rem,3vw,1.6rem);margin:36px 0 14px}
.rasy h3{font-size:1.1rem;margin:24px 0 6px}
.rasy small{color:#6b7572}
.rasy .media{display:block;width:100%;max-width:400px;aspect-ratio:1;margin:auto;border-radius:12px;background:#e4eae8;object-fit:contain}
.rasy div.media{display:grid;place-items:center}
.rasy .box{border:2px solid #e3e8e6;border-radius:16px;padding:20px;margin:40px 0 20px}
.rasy .price{color:var(--red);font-size:2.2rem;font-weight:700;line-height:1.3}
.rasy .row{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-top:14px}
.rasy .qty{display:flex;align-items:center;border:1px solid #d5dcd9;border-radius:12px}
.rasy button,.rasy .btn{font:inherit;font-weight:600;cursor:pointer;border:0;text-decoration:none}
.rasy .qty button{background:none;width:40px;height:44px;font-size:1.2rem}
.rasy .btn{border-radius:30px;padding:10px 22px;background:var(--green);color:#fff;text-align:center}
.rasy .wa{background:#25d366}
.rasy button:focus-visible,.rasy a:focus-visible{outline:3px solid var(--gold);outline-offset:2px}
.rasy iframe{width:100%;aspect-ratio:16/9;border:0;border-radius:12px;margin-top:16px}
.rasy ul{padding-left:22px}
.rasy table{width:100%;border-collapse:collapse;table-layout:fixed;overflow-wrap:anywhere}
.rasy th,.rasy td{border:1px solid #e3e8e6;padding:10px 12px;text-align:left}
.rasy th{width:35%}
.rasy footer{border-top:1px solid #e3e8e6;margin-top:28px;padding-top:12px}
.rasy .tag{background:#fdf1d6;color:var(--green);border-radius:20px;padding:4px 14px;font-size:.85rem;font-weight:600}
@media(max-width:480px){.rasy .row .btn{width:100%}}
`;

export default function RoyalAmritSanjivniYagya({ data = DATA }) {
  const [qty, setQty] = useState(1);
  const d = data;
  // Dollar sign instead of the rupee sign
  const price = d.price ? `$${d.price.toLocaleString("en-US")}` : "Price on request";
  const wa = (text) => `https://wa.me/${d.whatsapp}?text=${encodeURIComponent(text)}`;
  const mail = `mailto:${d.email}?subject=${encodeURIComponent(`Enquiry: ${d.title}`)}&body=${encodeURIComponent(
    `Hello,\n\nI would like to enquire about ${d.title} (quantity: ${qty}).\n\nThank you.`
  )}`;
  const page = typeof window !== "undefined" ? window.location.href : "";
  const url = encodeURIComponent(page);
  const shares = [
    ["WhatsApp", `https://wa.me/?text=${url}`, "#25d366"],
    ["Facebook", `https://www.facebook.com/sharer/sharer.php?u=${url}`, "#1877f2"],
    // ["X", `https://twitter.com/intent/tweet?url=${url}`, "#000"],
    // ["LinkedIn", `https://www.linkedin.com/sharing/share-offsite/?url=${url}`, "#0a66c2"],
  ];
  const change = (n) => setQty(Math.max(1, qty + n));

  return (
    <section className="rasy" id="RoyalAmritSanjivniYagya">
      <style>{CSS}</style>
      <article>
        <small>{d.date}</small>
        <h1>{d.title} – {d.subtitle}</h1>
        {d.image ? (
          <img className="media" src={d.image} alt={d.title} />
        ) : (
          <div className="media">[Yagya image]</div>
        )}

        <div className="box">
          <small>Price</small>
          <div className="price">{price}</div>
          <small>{d.priceNote}</small>
          <div className="row">
            <div className="qty">
              <button onClick={() => change(-1)} aria-label="Decrease quantity">−</button>
              <b>{qty}</b>
              <button onClick={() => change(1)} aria-label="Increase quantity">+</button>
            </div>
            <a className="btn" href={mail}>✉️ Email</a>
            <a className="btn wa" href={wa(`I would like to book ${d.title} (quantity: ${qty}).`)} target="_blank" rel="noreferrer">
              💬 Book on WhatsApp
            </a>
            <a style={{ background: "#E05318" }} className="btn wa" href="/bank-transfer">
              🏦 Bank Account Details
            </a>
          </div>
        </div>

        {d.intro.map((p) => <p key={p}>{p}</p>)}
        {d.video && <iframe src={d.video} title={`${d.title} video`} allowFullScreen />}

        <h2>🕉️ Business Success & Wealth Yagya Packages</h2>
        <p>Since 2 Pandits are involved in this Yajna, the cost is $7; we would be grateful for your contribution.</p>
        <table>
          <tbody>
            {[...d.specs, ["Price", price]].map(([k, v]) => (
              <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>
            ))}
          </tbody>
        </table>
        <h2> Benefits of Super Agatya Krit Maha Lakshmi Wealth Yagya</h2>
        <ul>{d.features.map(([k, v]) => <li key={k}>🪔 <b>{k}:</b> {v}</li>)}</ul>



        <h2>Why Choose Shreeji Yagya Foundation?</h2>
        <ul>{d.audience.map((a) => <li key={a}>{a}</li>)}</ul>

        {/* <h2>🔗 Benefits of Super Amrit Sanjivni Health Yagya</h2>
        <p>{d.related}</p> */}

        <h2> 🪔 Invite the Divine Blessings of Goddess Maha Lakshmi</h2>
        <p>Experience the spiritual significance of the Super Agatya Krit Maha Lakshmi Wealth Yagya and seek the divine grace of Goddess Maha Lakshmi for wealth, abundance, financial prosperity, and success.</p>
        <p><b>30 Days of Sacred Worship. 5 Dedicated Pandits. Divine Blessings of Goddess Maha Lakshmi.</b></p>
        <p>This Yagya is a spiritual and religious practice based on traditional Vedic beliefs. Its benefits are not scientifically guaranteed and it does not guarantee financial gains, wealth, business growth, or investment returns.</p>
        {/* {d.faqs.map(([q, a]) => (
          <div key={q}><h3>{q}</h3><p>{a}</p></div>
        ))}
        <p>{d.about}</p> */}

        <footer>
          {/* <div className="row">{d.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div> */}
          <div className="row">
            <b>Share:</b>
            {shares.map(([name, href, color]) => (
              <a key={name} className="btn" style={{ background: color }} href={href} target="_blank" rel="noreferrer">{name}</a>
            ))}
          </div>
        </footer>
      </article>
    </section>
  );
}