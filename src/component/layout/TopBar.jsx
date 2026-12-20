/* ------------------------------------------------------------------ */
/*  TopBar.jsx                                                         */
/* ------------------------------------------------------------------ */
// import "./TopBar.css";

/* ------------------------------------------------------------------ */
/*  DATA – edit contact details here                                   */
/* ------------------------------------------------------------------ */
const ADDRESS = "RAGHURAJ NAGAR, SATNA, MADHYA PRADESH";
const PHONES = ["+91- 9621215156"];
const SMS_NUMBER = "+917024159599"; // number that opens in the SMS app
const EMAIL = "info@example.com"; // TODO: replace with your real email
const MAP_LINK =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent("Raghuraj Nagar, Satna, Madhya Pradesh");

const telHref = (p) => `tel:${p.replace(/[^+\d]/g, "")}`;

/* ------------------------------------------------------------------ */
/*  Icons                                                              */
/* ------------------------------------------------------------------ */
const PinIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="currentColor"
      d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"
    />
  </svg>
);

const PhoneIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="currentColor"
      d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1l-2.2 2.2Z"
    />
  </svg>
);

const SmsIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
    <rect
      x="6"
      y="2.5"
      width="12"
      height="19"
      rx="2"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    />
    <path
      d="M10.5 18.5h3"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const MailIcon = () => (
  <svg width="16" height="14" viewBox="0 0 24 24" aria-hidden="true">
    <rect
      x="2.5"
      y="4.5"
      width="19"
      height="15"
      rx="2"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    />
    <path
      d="m3 6.5 9 7 9-7"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

function FacebookIcon() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <rect width="32" height="32" fill="#1877f2" />
      <path
        fill="#fff"
        d="M22.2 32V19.6h4.1l.7-4.8h-4.8v-3.1c0-1.4.7-2.6 2.7-2.6H27V4.9S25.2 4.6 23.4 4.6c-3.8 0-6.2 2.3-6.2 6.4v3.8H13v4.8h4.2V32h5z"
      />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <rect width="32" height="32" fill="#d9232d" />
      <path fill="#fff" d="M13 11.5v9l8-4.5-8-4.5z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="ig-grad" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#fdc468" />
          <stop offset="0.35" stopColor="#e1306c" />
          <stop offset="0.7" stopColor="#833ab4" />
          <stop offset="1" stopColor="#5b51d8" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" fill="url(#ig-grad)" />
      <rect
        x="7"
        y="7"
        width="18"
        height="18"
        rx="5"
        fill="none"
        stroke="#fff"
        strokeWidth="2"
      />
      <circle cx="16" cy="16" r="4.2" fill="none" stroke="#fff" strokeWidth="2" />
      <circle cx="21.3" cy="10.7" r="1.2" fill="#fff" />
    </svg>
  );
}

/* ---- NEW: LinkedIn icon (added after Instagram) ------------------- */
function LinkedInIcon() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <rect width="32" height="32" fill="#0a66c2" />
      <g transform="translate(3.1 4.1)">
        <path
          fill="#fff"
          d="M5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065Z"
        />
        <path fill="#fff" d="M7.119 20.452H3.555V9h3.564v11.452Z" />
        <path
          fill="#fff"
          d="M9.351 9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9Z"
        />
      </g>
    </svg>
  );
}

const defaultSocial = {
  facebook: "https://facebook.com",
  youtube: "https://youtube.com",
  instagram: "https://instagram.com",
};

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */
export default function TopBar() {
  return (
    <div className="sg-topbar">
      <div className="sg-topbar__inner">
        {/* Left: address + phone numbers */}
        <ul className="sg-topbar__group sg-topbar__group--left">
          {/* <li>
            <a
              href={MAP_LINK}
              target="_blank"
              rel="noreferrer"
              className="sg-topbar__item"
            >
              <PinIcon />
              <span>{ADDRESS}</span>
            </a>
          </li> */}
          <li className="sg-topbar__phones">
            <span className="sg-topbar__item">
              <PhoneIcon />
              <span>
                {PHONES.map((p, i) => (
                  <span key={p}>
                    <a href={telHref(p)}>{p}</a>
                    {i < PHONES.length - 1 && ", "}
                  </span>
                ))}
              </span>
            </span>
          </li>
        </ul>

        {/* Right: GST + social */}
        <ul className="sg-topbar__group sg-topbar__group--right">
          {/* <li>
            <a href={`sms:${SMS_NUMBER}`} className="sg-topbar__item">
              <SmsIcon />
              <span>GST : 23ABRCS0760N1ZV</span>
            </a>
          </li> */}
          <li>
            <div className="footer-middle">
              <div className="social">
                {/* <span className="social-label">Follow Us :</span> */}
                <a
                  className="social-link"
                  to="https://www.facebook.com/ssgu.machinerypvtltd/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                >
                  <FacebookIcon />
                </a>
                {/* <a
                  className="social-link"
                  href="https://www.youtube.com/channel/UCRje5pryt-YwblPN0J7k4aA"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                >
                  <YouTubeIcon />
                </a> */}
                <a
                  className="social-link"
                  to="https://www.instagram.com/ssgu_machinery_pvtltd/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  <InstagramIcon />
                </a>

                {/* ---- NEW: LinkedIn ---- */}
                {/* <a
                  className="social-link"
                  href="https://in.linkedin.com/in/gaurav-dwivedi-6684b11b3"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <LinkedInIcon />
                </a> */}
              </div>
              {/* <VisitorCounter count={visitorCount} /> */}
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
}