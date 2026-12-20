import React from "react";
// import "./ServicesSection.css";

/* ---------- Icons ---------- */
const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
    <path d="M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm4 17.2a1.1 1.1 0 1 0 0-2.2 1.1 1.1 0 0 0 0 2.2zM8 5v11h8V5H8z" />
  </svg>
);
const CodeIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="4" width="18" height="12" rx="2" />
    <path d="M10 8.5 8 10l2 1.5M14 8.5l2 1.5-2 1.5M2 20h20" />
  </svg>
);
const GearIcon = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
    <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm9 5v-2l-2.1-.6a7 7 0 0 0-.7-1.7l1.1-1.9-1.4-1.4-1.9 1.1a7 7 0 0 0-1.7-.7L13 3h-2l-.6 2.1a7 7 0 0 0-1.7.7L6.8 4.7 5.4 6.1l1.1 1.9a7 7 0 0 0-.7 1.7L3.7 11v2l2.1.6c.2.6.4 1.2.7 1.7l-1.1 1.9 1.4 1.4 1.9-1.1c.5.3 1.1.5 1.7.7L11 21h2l.6-2.1c.6-.2 1.2-.4 1.7-.7l1.9 1.1 1.4-1.4-1.1-1.9c.3-.5.5-1.1.7-1.7L21 13z" />
  </svg>
);

/* ---------- Content (edit / add services here) ---------- */
const services = [
  {
    id: "01",
    icon: <PhoneIcon />,
    tone: "cyan",
    title: "Our Mission",
    text: "My mission is to preserve the ancient wisdom of the Vedas and make authentic Vedic knowledge, spiritual practices, and traditional Yagya ceremonies accessible to people from India and around the world. At Shreeji Yagya Foundation, we are committed to maintaining the authenticity of Vedic traditions, following proper rituals, respecting Guru Parampara, and providing sincere and dedicated spiritual services.",
    tech: ["React Native", "Flutter", "iOS Swift", "Android Kotlin"],
    link: "/services/mobile-app-development",
  },
  {
    // id: "02",
    // icon: <CodeIcon />,
    // tone: "green",
    // title: "Our Vision",
    text: "I warmly welcome everyone seeking spiritual knowledge, inner peace, Vedic wisdom, and a deeper connection with Sanatan Dharma to our Ashram. With the blessings of my Guru and the grace of the Divine, I hope to continue serving humanity through the eternal knowledge of the Vedas.",
    // tech: ["Next.js", "React", "Node.js", "PostgreSQL / MongoDB"],
    // link: "/services/web-saas-development",
    // color:"#ffffff",
  },
];

export default function ServicesSection() {
  return (
    <section className="svc">
      <div className="svc__container">
        <header className="svc__head">
          <span className="svc__pill">
            <GearIcon /> Shriji Yajna Foundation
          </span>
          <h2 className="svc__title" style={{color:"white"}}> Our Mission</h2>
        </header>

        <div className="svc__grid">
          {services.map((s) => (
            <article key={s.id} className={`svc__card svc__card--${s.tone}`}>
              <div className="svc__top">
                {/* <span className="svc__icon">{s.icon}</span> */}
                <span className="svc__num">{s.id}</span>
              </div>

              <h3 style={{color:"white"}}>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
