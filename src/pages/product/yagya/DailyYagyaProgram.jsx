import { useState } from "react";

// Replace everything in [brackets] and the empty strings with your real details.
const DATA = {
  // date: "[Publish date]",
  title: "About Daily Yagya Program:",
  // subtitle: "Shreeji Yagya",
  image: "https://res.cloudinary.com/v1o0fjlv/image/upload/v1797448255/joiu.jpg", // image URL
  video: "", // YouTube embed URL, e.g. https://www.youtube.com/embed/VIDEO_ID
  price: 200, // number in US dollars; 0 shows "Price on request"
  priceNote: "Final price and arrangements will be confirmed on Email & WhatsApp.",
  whatsapp: "919621215156", // digits with country code, e.g. 91XXXXXXXXXX
  email: "shreejiyagyafoundation@gmail.com", // e.g. info@yourdomain.com
  intro: [
    // "[Introduce the Royal Amrit Sanjivni Yagya: what it is and who performs it.]",
    // "[Explain how it is performed and what the family or devotee needs to do.]",
  ],
  features: [
    ["Daily Divine Blessings", "Seek the grace and blessings of the Divine through regular Vedic rituals."],
    ["Peace & Positivity", "Encourage a peaceful, positive, and spiritually uplifting environment"],
    ["Health & Well-being", "Offer prayers for good health, vitality, and happiness for yourself and your family."],
    ["Prosperity & Abundance", "Seek divine blessings for financial stability, prosperity, and success."],
    ["Removal of Obstacles", "Perform traditional prayers for overcoming difficulties and challenges in life."],
    ["Family Harmony", "Invoke blessings for love, happiness, understanding, and harmony within the family."],
    ["Spiritual Growth", "Strengthen devotion, faith, inner awareness, and connection with Vedic traditions."],
    ["Continuous Spiritual Support", "8. Maintain a regular connection with sacred Vedic practices throughout the month."],
  ],
  specs: [
    ["Monthly Yagya ", "Package"],
    ["Duration", "30 consecutive days (one month)"],
    ["Pandits", "1 dedicated Vedic Pandit"],
    ["Rituals", "Daily Yagya, Vedic Mantra Chanting & Sacred Offerings"],
    ["Purpose", "Peace, Health, Prosperity, Protection & Spiritual Well-being"],
  ],
  audience: ["At Shreeji Yagya Foundation, we are committed to preserving and promoting authentic Vedic traditions through regular sacred ceremonies and dedicated spiritual practices. Our Daily Yagya Program is designed to make traditional Vedic worship accessible through continuous prayers, mantra chanting, and sacred fire rituals performed with devotion and sincerity. We believe that regular spiritual practices nurture faith, encourage positivity, and bring a sense of peace and harmony into everyday life."],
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
        <h2> Benefits of the Daily Yagya Program</h2>
        <ul>{d.features.map(([k, v]) => <li key={k}>🪔 <b>{k}:</b> {v}</li>)}</ul>



        <h2>Why Choose Shreeji Yagya Foundation?</h2>
        <ul>{d.audience.map((a) => <li key={a}>{a}</li>)}</ul>

        {/* <h2>🔗 Benefits of Super Amrit Sanjivni Health Yagya</h2>
        <p>{d.related}</p> */}

        <h2> 🪔 Begin Your Month of Daily Divine Blessings</h2>
        <p>Make sacred Vedic rituals a part of your spiritual journey. Participate in the month-long Daily Yagya Program and seek divine blessings for yourself, your family, and your loved ones.</p>
        <p><b>30 Days of Devotion. Daily Prayers. Continuous Divine Blessings.</b></p>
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