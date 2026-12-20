import React from "react";

/* ------------------------------------------------------------------
   Kindness Welfare Association – Footer
   - Pure React, no extra dependencies (icons are inline SVG)
   - Styles are scoped under .kw-footer and injected via <style>
   - Responsive: 1 col (mobile) -> 2 cols (tablet) -> 4 cols (desktop)
   - Includes the sticky mobile "Donate now" bar (hidden on md+)
   Usage:  import Footer from "./Footer";  ...  <Footer />
------------------------------------------------------------------- */

const PHONE_DISPLAY = "+91-9621215156";
const PHONE_WA = "919621215156";
const EMAIL = "shreejiyagyafoundation@gmail.com";

const explore = [
  { label: "Home", to: "/" },
  // { label: "Our Blog", to: "/blog" },

  { label: "About Us ", to: "/About" },
  // { label: "Campaigns", to: "/campaigns" },
  { label: "Our Gallery", to: "/gallery" },
  // { label: "Team", href: "/team" },
];

const getInvolved = [
  // { label: "Volunteer", to: "/volunteer" },
  { label: "Contact Us", href: "/contact" },
  { label: "Donate online", href: "/bank-transfer" },
  { label: "Bank transfer / UPI", href: "/bank-transfer" },

];

const legal = [
  { label: "Terms", href: "/terms" },
  { label: "Privacy", href: "/privacy" },
  { label: "Refund policy", href: "/refund-policy" },
];

const registrations = [
  { label: "12A", value: "AAMCK1117BE20251" },
  { label: "80G", value: "AAMCK1117BF20261" },
  { label: "NGO Darpan", value: "RJ/2025/0786293" },
];

/* ---------- Icons ---------- */
const Svg = ({ children, size = 18, fill = "none" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={fill}
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const IconPin = () => (
  <Svg>
    <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </Svg>
);
const IconPhone = () => (
  <Svg>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
  </Svg>
);
const IconMail = () => (
  <Svg>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  </Svg>
);
const IconInstagram = () => (
  <Svg>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
  </Svg>
);
const IconFacebook = () => (
  <Svg>
    <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" />
  </Svg>
);
const IconYoutube = () => (
  <Svg>
    <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
    <path d="M10.5 9.5l4 2.5-4 2.5z" fill="currentColor" />
  </Svg>
);
const IconTwitter = () => (
  <Svg>
    <path d="M22 5.9a8 8 0 0 1-2.3.6 4 4 0 0 0 1.8-2.2 8 8 0 0 1-2.6 1A4 4 0 0 0 11.9 9 11.4 11.4 0 0 1 3.6 4.8a4 4 0 0 0 1.2 5.4 4 4 0 0 1-1.8-.5 4 4 0 0 0 3.2 4 4 4 0 0 1-1.8.1 4 4 0 0 0 3.7 2.8A8 8 0 0 1 2 18.2a11.400 11.400 0 0 0 6.200 1.800c7.400 0 11.500-6.200 11.500-11.500v-.5A8 8 0 0 0 22 5.900z" />
  </Svg>
);
const IconLinkedin = () => (
  <Svg>
    <path d="M7 10v8M7 6.5v.01M11 18v-8m0 3a3 3 0 0 1 6 0v5" />
  </Svg>
);
const IconHeart = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 21s-8-5.2-8-11a4.500 4.500 0 0 1 8-2.800A4.500 4.500 0 0 1 20 10c0 5.800-8 11-8 11z" />
  </svg>
);
const IconWhatsApp = () => (
  <svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 21l1.6-4.800A8.500 8.500 0 1 1 8 19.500L3 21z" />
    <path d="M9 9.500c0 3 2.500 5.500 5.500 5.500l1.200-1.300-2-1-.9.700a3.500 3.500 0 0 1-1.800-1.800l.7-.9-1-2L9 9.500z" fill="currentColor" stroke="none" />
  </svg>
);

const Logo = () => (
  <a href="/" className="kw-logo" aria-label="Kindness Welfare Association – Home">
    <img
      src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1795772372/Shreeji_Yagya_Foundation_Logo.png"
      alt="Shreeji yagya foundation"
      style={{ height: "82px", width: "119px" }}
    />
    {/* <span className="kw-logo-text">
      <strong>Kindness</strong>
      <small>Welfare Association</small>
    </span> */}
  </a>
);

const socials = [
  { name: "Facebook", href: "https://www.facebook.com/share/1ZKsq613Td/", Icon: IconFacebook },
  { name: "YouTube", href: "https://youtube.com/@gauravdwivedi8481?si=dbBa-tTY3nBtx6nE", Icon: IconYoutube },
  { name: "Instagram", href: "https://www.instagram.com/gaurav_sharan_ji_maharaj_?lqvp=MW9lYzBvZ291eGNlcA==", Icon: IconInstagram },

  // { name: "Twitter", href: "https://twitter.com/", Icon: IconTwitter },
  // { name: "LinkedIn", href: "https://linkedin.com/", Icon: IconLinkedin },
];

/* ---------- Styles ---------- */
const css = `
.kw-footer{
  --kw-orange:#f58426;
  --kw-orange-dark:#e5701a;
  --kw-ink:#0f172a;
  --kw-text:#4b5563;
  --kw-line:#f3e3d4;
  position:relative;
  background:linear-gradient(180deg,#fff9f4 0%,#fff4ea 100%);
  color:var(--kw-text);
  font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;
  overflow:hidden;
  border-top:1px solid var(--kw-line);
}
.kw-footer *{box-sizing:border-box}
.kw-footer a{color:inherit;text-decoration:none}
.kw-wrap{width:100%;max-width:1200px;margin:0 auto;padding:0 20px}

/* top section */
.kw-top{
  display:grid;
  grid-template-columns:1fr;
  gap:36px;
  padding:56px 0 40px;
}
.kw-brand p{
  margin:18px 0 0;
  max-width:360px;
  font-size:15px;
  line-height:1.7;
}

/* logo */
.kw-logo{display:inline-flex;align-items:center;gap:12px}
.kw-logo-mark{
  width:40px;height:40px;border-radius:12px;
  background:linear-gradient(135deg,#ff9a3c,var(--kw-orange));
  display:grid;place-items:center;
  box-shadow:0 6px 14px -6px rgba(245,132,38,.6);
  flex-shrink:0;
}
.kw-logo-text{display:flex;flex-direction:column;line-height:1.1}
.kw-logo-text strong{font-size:18px;font-weight:700;color:var(--kw-ink)}
.kw-logo-text small{
  margin-top:3px;font-size:10.5px;font-weight:600;
  letter-spacing:.16em;text-transform:uppercase;color:#475569;
}

/* socials */
.kw-socials{display:flex;flex-wrap:wrap;gap:10px;margin-top:24px}
.kw-socials a{
  width:36px;height:36px;border-radius:50%;
  display:grid;place-items:center;
  background:#fff;border:1px solid var(--kw-line);
  color:var(--kw-orange);
  transition:background .2s,color .2s,transform .2s,border-color .2s;
}
.kw-socials a:hover{background:var(--kw-orange);color:#fff;border-color:var(--kw-orange);transform:translateY(-2px)}

/* link columns */
.kw-col h4{
  margin:0 0 18px;
  font-size:12px;font-weight:700;
  letter-spacing:.2em;text-transform:uppercase;color:var(--kw-ink);
}
.kw-col ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:14px}
.kw-col li a{font-size:14.5px;transition:color .2s}
.kw-col li a:hover{color:var(--kw-orange)}

/* contact */
.kw-contact li{display:flex;align-items:flex-start;gap:12px;font-size:14.5px;line-height:1.6}
.kw-contact li svg{color:var(--kw-orange);margin-top:3px;flex-shrink:0}
.kw-contact a{word-break:break-word;transition:color .2s}
.kw-contact a:hover{color:var(--kw-orange)}

/* watermark */
.kw-mark{
  border-top:1px solid var(--kw-line);
  text-align:center;
  user-select:none;pointer-events:none;
  padding:28px 0 8px;
}
.kw-mark span{
  display:block;
  font-size:clamp(72px,19vw,210px);
  font-weight:800;line-height:.9;letter-spacing:-.05em;
  color:var(--kw-orange);opacity:.13;
}

/* registrations */
.kw-reg{padding:20px 0 24px;font-size:12px}
.kw-reg p{margin:0 0 8px}
.kw-reg ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:6px 22px}
.kw-reg b{color:var(--kw-ink);font-weight:700;margin-right:4px}

/* bottom bar */
.kw-bottom{
  border-top:1px solid var(--kw-line);
  padding:20px 0 28px;
  display:flex;flex-direction:column;gap:14px;
  font-size:12.5px;
}
.kw-legal{display:flex;flex-wrap:wrap;gap:8px 22px;align-items:center}
.kw-legal a:hover{color:var(--kw-orange)}
.kw-legal strong{color:var(--kw-ink)}

/* sticky mobile donate bar */
.kw-donate-bar{
  position:fixed;left:0;right:0;bottom:0;z-index:30;
  display:flex;align-items:center;gap:12px;
  padding:12px 16px calc(12px + env(safe-area-inset-bottom,0px));
  background:rgba(255,255,255,.95);
  -webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);
  border-top:1px solid var(--kw-line);
}
.kw-wa{
  width:48px;height:48px;border-radius:50%;flex-shrink:0;
  display:grid;place-items:center;
  border:1px solid var(--kw-line);background:#fff;color:#25d366;
}
.kw-donate-btn{
  flex:1;height:48px;border:0;border-radius:999px;cursor:pointer;
  display:inline-flex;align-items:center;justify-content:center;gap:8px;
  background:var(--kw-orange);color:#fff;font:600 16px/1 inherit;
  font-family:inherit;
  box-shadow:0 10px 20px -10px rgba(245,132,38,.8);
  transition:background .2s;
}
.kw-donate-btn:hover{background:var(--kw-orange-dark)}
.kw-spacer{height:80px}

/* focus */
.kw-footer a:focus-visible,.kw-donate-btn:focus-visible{outline:2px solid var(--kw-orange);outline-offset:3px;border-radius:6px}

/* tablet */
@media (min-width:640px){
  .kw-wrap{padding:0 32px}
  .kw-top{grid-template-columns:1fr 1fr;gap:40px 32px}
  .kw-brand{grid-column:1 / -1}
}

/* desktop */
@media (min-width:1024px){
  .kw-wrap{padding:0 40px}
  .kw-top{
    grid-template-columns:minmax(0,2.1fr) repeat(3,minmax(0,1fr));
    gap:40px;padding:72px 0 56px;
  }
  .kw-brand{grid-column:auto}
  .kw-bottom{flex-direction:row;justify-content:space-between;align-items:center}
  .kw-donate-bar,.kw-spacer{display:none}
}
@media (prefers-reduced-motion:reduce){
  .kw-footer *{transition:none!important}
}
`;

/* ---------- Component ---------- */
export default function Footer({ onDonate }) {
  const year = new Date().getFullYear();

  const handleDonate = () => {
    if (typeof onDonate === "function") onDonate();
    else window.location.href = "/bank-transfer";
  };

  const waLink = `https://wa.me/${PHONE_WA}?text=${encodeURIComponent(
    "Hi Shreeji yagya foundation! I'd like to know more about donating / volunteering. Please guide me."
  )}`;

  return (
    <>
      <style>{css}</style>

      <footer className="kw-footer">
        <div className="kw-wrap">
          {/* 1. Brand + Explore + Get involved + Reach us */}
          <div className="kw-top">
            <div className="kw-brand">
              <Logo />
              <p>
                Shreeji Yagya Foundation is dedicated to promoting spiritual awareness, cultural values, social welfare, and humanity.
              </p>
              <div className="kw-socials">
                {socials.map(({ name, href, Icon }) => (
                  <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name}>
                    <Icon />
                  </a>
                ))}
              </div>
            </div>

            <nav className="kw-col" aria-label="Explore">
              <h4>Quick Link</h4>
              <ul>
                {explore.map((l) => (
                  <li key={l.label}><a href={l.href}>{l.label}</a></li>
                ))}
              </ul>
            </nav>

            <nav className="kw-col" aria-label="Get involved">
              <h4>Get involved</h4>
              <ul>
                {getInvolved.map((l) => (
                  <li key={l.label}><a href={l.href}>{l.label}</a></li>
                ))}
              </ul>
            </nav>

            <div className="kw-col">
              <h4>Reach us</h4>
              <ul className="kw-contact">
                <li>
                  <IconPin />
                  <address style={{ fontStyle: "normal" }}>
                    <a href="https://share.google/HkXozzsZAZIpqlMZG" target="_blank"> Ranehi, Kothi, Madhya Pradesh 485666, satna, Madhya Pradesh 485666 </a>

                  </address>
                </li>
                <li>
                  <IconPhone />
                  <a href={`tel:${PHONE_DISPLAY.replace(/-/g, "")}`}>{PHONE_DISPLAY}</a>
                </li>
                <li>
                  <IconMail />
                  <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                </li>
              </ul>
            </div>
          </div>

          {/* 2. Big watermark */}
          <div className="kw-mark" aria-hidden="true">
            <span>Shreeji</span>
          </div>

          {/* 3. Registrations */}
          {/* <div className="kw-reg">
            <p>Registered under</p>
            <ul>
              {registrations.map((r) => (
                <li key={r.label}>
                  <b>{r.label}</b>
                  {r.value}
                </li>
              ))}
            </ul>
          </div> */}

          {/* 4. Bottom bar */}
          <div className="kw-bottom">
            <p style={{ margin: 0 }}>
              © {year} Shreeji Yagya Foundation Designed by <a href="https://websolutionind.com/" target="_blank">Web Solution</a>
            </p>
            {/* <div className="kw-legal">
              {legal.map((l) => (
                <a key={l.label} href={l.href}>{l.label}</a>
              ))}
              <span>
                Technology partner <strong>Triyak</strong>
              </span>
            </div> */}
          </div>
        </div>

        {/* keeps content clear of the sticky bar on mobile */}
        <div className="kw-spacer" aria-hidden="true" />
      </footer>

      {/* 5. Sticky mobile donate bar (hidden on desktop) */}
      <div className="kw-donate-bar" role="region" aria-label="Quick donate">
        <a className="kw-wa" href={waLink} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
          <IconWhatsApp />
        </a>
        <button type="button" className="kw-donate-btn" onClick={handleDonate} style={{ color: "#FF7722" }}>
          <IconHeart /> Donate now
        </button>
      </div>
    </>
  );
}