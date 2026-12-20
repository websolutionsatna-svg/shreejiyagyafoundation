import React, { useCallback, useEffect, useState } from "react";

/* ---------- Content (edit / add testimonials here) ---------- */
const testimonials = [
  {
    name: "Mr. Vishal Mishra", role: "Client Success Stories", initials: "VM", rating: 5,
    text: "Since I completed my yagyas, my life has gone lot more smoothly! Calm and no more mishaps! I feel at ease and in harmony. I'm content and appreciative.  My relationship is no longer tense; instead, we are enjoying each other's company."
  },
  {
    name: "Mr. Vijay Solanki", role: "Client Success Stories", initials: "VS", rating: 5,
    text: "I have been feeling so much better since participating in the Yagyas. The whole experience was truly beautiful, deep, and meaningful. I felt a huge shift in the anxiety I had been carrying about my current relationship. It was almost like something heavy had been lifted from my entire body, leaving me feeling lighter, calmer, and more at peace."
  },
  {
    name: "Mr. Matthias Aurelian", role: "Client Success Stories", initials: "MA", rating: 5,
    text: "A beautiful, peaceful, and spiritual place with a truly divine atmosphere. The Yagyas are performed with great devotion, authenticity, and in accordance with traditional teachings. It is a wonderful place to experience inner peace, positivity, and spiritual growth. Truly a special place!"
  },
  // Placeholder reviews - replace with real ones
  {
    name: "Mr. Sanatan Urmaliya", role: "Client Success Stories", initials: "SU", rating: 5,
    text: "A truly beautiful, peaceful, and spiritually uplifting place. From the moment you arrive, you feel a sense of calm, positivity, and divine energy. The Yagyas are performed with great devotion, sincerity, and respect for traditional teachings. Every experience here touches the heart and brings a deep sense of inner peace. "
  },
  {
    name: "Mr. Shivanand Tiwari", role: "Client Success Stories", initials: "ST", rating: 5,
    text: "It was such a powerful experience, and I could really feel the difference once the Yagya was completed. I honestly wished it could have continued! I felt so strong, grounded, and protected, and that feeling is still with me."
  },
  {
    name: "Mr. Vinaypandey Pandey", role: "Client Success Stories", initials: "VP", rating: 5,
    text: "The experience marked a profound inner transformation. Even after the Yagya was completed, I could clearly feel the positive shift and wished the experience could continue. I felt grounded, strong, secure, and deeply protected. That feeling of peace and protection continues even today."
  },
];

/* Constellation background: nodes (x, y, colour) and the lines between them */
const NODES = [
  [490, 36, "#6d8cf5"], [560, 24, "#b44df0"], [550, 108, "#6d8cf5"], [337, 56, "#b44df0"],
  [61, 160, "#38bdf8"], [140, 154, "#6d8cf5"], [163, 159, "#6d8cf5"], [33, 252, "#a855f7"],
  [789, 160, "#38bdf8"], [1305, 58, "#b44df0"], [150, 418, "#6d8cf5"], [344, 432, "#a855f7"],
  [234, 492, "#6d8cf5"], [247, 513, "#38bdf8"], [387, 471, "#38bdf8"], [562, 497, "#b44df0"],
  [634, 492, "#a855f7"], [705, 415, "#6d8cf5"], [755, 487, "#38bdf8"], [838, 507, "#6d8cf5"],
  [907, 484, "#38bdf8"], [1157, 461, "#38bdf8"], [1344, 503, "#38bdf8"], [549, 516, "#38bdf8"],
  [643, 412, "#a855f7"],
];
const EDGES = [
  [0, 1], [1, 2], [0, 2], [3, 0], [4, 5], [5, 6], [4, 7], [5, 7], [10, 11], [10, 12], [11, 12],
  [12, 13], [11, 14], [14, 12], [15, 16], [16, 17], [17, 18], [18, 19], [19, 20], [15, 23], [16, 24],
  [24, 17], [8, 2], [11, 24], [21, 22],
];

function NetworkBackground() {
  return (
    <svg className="tm__net" viewBox="0 0 1366 540" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g stroke="#a78bfa" strokeOpacity=".4" strokeWidth="1">
        {EDGES.map(([a, b], i) => (
          <line key={i} x1={NODES[a][0]} y1={NODES[a][1]} x2={NODES[b][0]} y2={NODES[b][1]} />
        ))}
      </g>
      {NODES.map(([x, y, c], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="9" fill={c} opacity=".16" />
          <circle cx={x} cy={y} r="4" fill="#fff" stroke={c} strokeWidth="2" />
        </g>
      ))}
    </svg>
  );
}

/* How many cards are visible: 3 desktop, 2 tablet, 1 mobile */
function usePerView() {
  const get = () =>
    typeof window === "undefined" ? 3 : window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1;
  const [per, setPer] = useState(get);
  useEffect(() => {
    const onResize = () => setPer(get());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return per;
}

export default function TestimonialsSection({ autoPlay = true, interval = 3500 }) {
  const per = usePerView();
  const maxIndex = Math.max(0, testimonials.length - per);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [touchX, setTouchX] = useState(null);

  const go = useCallback(
    (i) => setIndex(Math.min(Math.max(i, 0), maxIndex)),
    [maxIndex]
  );
  const next = useCallback(() => setIndex((i) => (i >= maxIndex ? 0 : i + 1)), [maxIndex]);
  const prev = () => setIndex((i) => (i <= 0 ? maxIndex : i - 1));

  // keep index valid when screen size changes
  useEffect(() => { setIndex((i) => Math.min(i, maxIndex)); }, [maxIndex]);

  // AUTOPLAY: moves to the next card every `interval` ms.
  // Timer restarts after every slide change (also after a manual click/swipe).
  // Pauses only while the mouse is over the slider (desktop).
  useEffect(() => {
    if (!autoPlay || paused || maxIndex === 0) return;
    const t = setTimeout(next, interval);
    return () => clearTimeout(t);
  }, [autoPlay, paused, index, next, interval, maxIndex]);

  const canHover = () =>
    typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches;

  const onTouchEnd = (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 40) (dx < 0 ? next : prev)();
    setTouchX(null);
  };

  return (
    <section className="tm">
      <NetworkBackground />

      <div className="tm__container">
        <header className="tm__head">
          <span className="tm__pill">Client Love</span>
          <h2 className="tm__title">
            Client &   <span className="tm__grad">Student Reviews</span>
          </h2>
        </header>

        <div
          className="tm__viewport"
          onMouseEnter={() => canHover() && setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
          onTouchEnd={onTouchEnd}
        >
          <div className="tm__track" style={{ "--i": index, "--per": per }}>
            {testimonials.map((t) => (
              <article className="tm__card" key={t.name}>
                <div className="tm__stars" aria-label={`${t.rating} out of 5 stars`}>
                  {"★".repeat(t.rating)}
                </div>
                <blockquote>“{t.text}”</blockquote>
                <footer>
                  <span className="tm__avatar">{t.initials}</span>
                  <div>
                    <strong>{t.name}</strong>
                    <small>{t.role}</small>
                  </div>
                </footer>
              </article>
            ))}
          </div>
        </div>

        <div className="tm__nav">
          <button type="button" className="tm__arrow" onClick={prev} aria-label="Previous testimonial">‹</button>
          <div className="tm__dots" role="tablist">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Go to slide ${i + 1}`}
                className={`tm__dot${i === index ? " is-active" : ""}`}
                onClick={() => go(i)}
              />
            ))}
          </div>
          <button type="button" className="tm__arrow" onClick={next} aria-label="Next testimonial">›</button>
        </div>
      </div>
    </section>
  );
}
