import { useState } from "react";

// Replace everything in [brackets] and the empty strings with your real details.
const DATA = {
  // date: "[Publish date]",
  title: "About Vastu Shanti Royal Yagya:",
  // subtitle: "Shreeji Yagya",
  image: "https://res.cloudinary.com/v1o0fjlv/image/upload/v1796897109/Colorful_Hindu_Havan_Ceremony_Under_a_Festive_Canopy_1.webp", // image URL
  video: "", // YouTube embed URL, e.g. https://www.youtube.com/embed/VIDEO_ID
  price: 900, // number in US dollars; 0 shows "Price on request"
  priceNote: "Final price and arrangements will be confirmed on Email & WhatsApp.",
  whatsapp: "919621215156", // digits with country code, e.g. 91XXXXXXXXXX
  email: "shreejiyagyafoundation@gmail.com", // e.g. info@yourdomain.com
  intro: [
    // "[Introduce the Royal Amrit Sanjivni Yagya: what it is and who performs it.]",
    // "[Explain how it is performed and what the family or devotee needs to do.]",
  ],
  features: [
    ["Positive Energy & Harmony", "Traditionally performed to invite positivity, peace, and harmony into a home or workplace."],
    ["Removal of Vastu Dosha", " Seeks divine blessings to address traditionally recognized Vastu-related imbalances."],
    ["Peace & Happiness", "Offers prayers for happiness, emotional well-being, and a peaceful atmosphere within the family."],
    ["Wealth & Prosperity:", "Invokes divine blessings for financial stability, abundance, and prosperity"],
    ["Family Well-being", "Seeks blessings for the health, happiness, protection, and harmony of family members."],
    ["Business Growth", " Offers prayers for professional success, business development, and positive opportunities."],
    ["Protection of Property", "Seeks divine blessings for the safety, well-being, and auspiciousness of the property and its occupants."],
    ["New Home & Property Blessings", "Traditionally performed before or after moving into a new home, office, shop, or commercial property."],
    ["Spiritual Purification", "Creates a sacred atmosphere through Vedic mantra chanting, worship, and Havan."],
    ["Balance of Five Elements", "Offers prayers for harmony among the five fundamental elements: Earth, Water, Fire, Air, and Space."],
  ],
  specs: [
    ["Level A ", "Premium Royal Yagya"],
    ["Duration", "28 Days"],
    ["Pandits", "2 Dedicated Vedic Pandits"],
    ["Yagya Type", " Extended Month-Long Vastu Shanti Yagya"],
    ["Primary Deity", "Goddess Maha Lakshmi"],
    ["Purpose", "Vastu Shanti, Positive Energy, Prosperity, Protection & Harmony"],
    ["Package Price", "$900"],
    ["Level B", "Standard Yagya"],
    ["Duration", "14 Days"],
    ["Pandits", "2 Dedicated Vedic Pandits"],
    ["Yagya Type", " Extended Vastu Shanti Yagya"],
    ["Purpose", "Peace, Harmony, Positive Energy & Vastu Shanti"],
    ["Package Price", "$450"],
    ["Level C", "Basic Yagya"],
    ["Duration", "7 Days"],
    ["Pandits", "2 Dedicated Vedic Pandits"],
    ["Yagya Type", " Traditional Vastu Shanti Yagya"],
    ["Purpose", "Vastu Shanti, Peace & Positive Energy"],
    ["Package Price", "$225"],
  ],
  audience: ["At Shreeji Yagya Foundation, we are dedicated to preserving authentic Vedic traditions and conducting sacred Yagyas with devotion, discipline, and spiritual dedication. Our ceremonies are performed according to traditional Vedic practices, helping individuals and families seek divine blessings for peace, prosperity, happiness, and harmony in their homes and workplaces. We believe that sacred rituals, devotion, and positive intentions create a meaningful spiritual connection with the Divine."],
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

        <h2>🕉️ Vastu Shanti Yagya Packages</h2>
        <p>Since 2 Pandits are involved in this Yajna, the cost is $7; we would be grateful for your contribution.</p>
        <table>
          <tbody>
            {[...d.specs, ["Price", price]].map(([k, v]) => (
              <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>
            ))}
          </tbody>
        </table>
        <h2> Benefits of Vastu Shanti Yagya</h2>
        <ul>{d.features.map(([k, v]) => <li key={k}>🪔 <b>{k}:</b> {v}</li>)}</ul>



        <h2>Why Choose Shreeji Yagya Foundation?</h2>
        <ul>{d.audience.map((a) => <li key={a}>{a}</li>)}</ul>

        {/* <h2>🔗 Benefits of Super Amrit Sanjivni Health Yagya</h2>
        <p>{d.related}</p> */}

        <h2> 🪔 Invite Divine Blessings into Your Home & Workplace</h2>
        <p>Experience the spiritual significance of Vastu Shanti Yagya and seek divine blessings for a peaceful, prosperous, harmonious, and positive living or working environment.</p>
        <p><b>Choose Your Level. Experience Sacred Vedic Worship. Invite Divine Blessings.</b></p>
        <p>Vastu Shanti Yagya is a spiritual and religious practice based on traditional Vedic beliefs. Its benefits are not scientifically guaranteed and it does not replace professional architectural, structural, or safety assessments.</p>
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