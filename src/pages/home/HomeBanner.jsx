import React, { useState, useEffect, useCallback } from "react";

/*
  Replace the image paths with your real product images
  (e.g. put them in /public/images/ and keep the paths below).
  Slide order: Roti Machines -> Dough Preparation -> Cooking & Cutting
*/
const slides = [
  {
    badge: "Shreeji Yagya Foundation",
    title: "Igniting The Sacred Fire Of Faith,   ",
    accent: "Purity & Positivity",
    text: "Strengthening Physical Health • Enhancing Mental Clarity • Cultivating Emotional Balance",
    main: { src: "https://res.cloudinary.com/v1o0fjlv/image/upload/v1795788200/Havan.webp", label: "Havan Yagya" },
    side: [
      { src: "https://res.cloudinary.com/v1o0fjlv/image/upload/v1795788652/30_-_Copy.jpg", label: "Encourages devotion" },
      { src: "https://res.cloudinary.com/v1o0fjlv/image/upload/v1795789070/40_-_Copy.webp", label: "Peace & Prosperity" },
    ],
  },
  {
    badge: "Shreeji Yagya Foundation", 
    title: "Inviting Prosperity, Success ",
    accent: "& Abundance Into Life",
    text: "Sacred Vedic Yagyas • Traditional Ayurvedic Wisdom • Spiritual Guidance & Counselling",
    main: { src: "https://res.cloudinary.com/v1o0fjlv/image/upload/v1795794721/Vibrant_Hindu_Puja_Floral_Altar_1.webp", label: "Glory to Lord Shiva" },
    side: [
      { src: "https://res.cloudinary.com/v1o0fjlv/image/upload/v1795794399/2_1.webp", label: "Om Namah Shivaya" },
      { src: "https://res.cloudinary.com/v1o0fjlv/image/upload/v1795794398/19.webp", label: "Hail Lord Shiva" },
    ],
  },
  {
    badge: "Shreeji Yagya Foundation",
    title: "Awaken Divine Energy",
    accent: "Invite Prosperity",
    text: " • Inner Peace & Spiritual Harmony • Prosperity & Abundance  • Divine Grace & Blessings",
    main: { src: "https://res.cloudinary.com/v1o0fjlv/image/upload/v1795798249/12.webp", label: "Sacred Vedic Fire Rituals" },
    side: [{ src: "https://res.cloudinary.com/v1o0fjlv/image/upload/v1795798919/14_-_Copy.webp", label: "Authentic Vedic Astrology" }],
  },
];

const AUTOPLAY_MS = 5000;

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(
    () => setIndex((i) => (i + 1) % slides.length),
    []
  );
  const prev = useCallback(
    () => setIndex((i) => (i - 1 + slides.length) % slides.length),
    []
  );

  useEffect(() => {
    if (paused) return undefined;
    const t = setInterval(next, AUTOPLAY_MS);
    return () => clearInterval(t);
  }, [paused, next]);

  const s = slides[index];

  return (
    <section
      className="hs"
      aria-roledescription="carousel"
      aria-label="Athak machines"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") prev();
        if (e.key === "ArrowRight") next();
      }}
    >
      <div className="hs__ring" aria-hidden="true" />

      <button
        type="button"
        className="hs__arrow hs__arrow--prev"
        onClick={prev}
        aria-label="Previous slide"
      >
        ‹
      </button>

      <div
        className="hs__slide"
        key={index}
        role="group"
        aria-roledescription="slide"
        aria-label={`${index + 1} of ${slides.length}`}
      >
        <div className="hs__content">
          <span className="hs__badge">{s.badge}</span>
          <h1 className="hs__title">
            {s.title} <span>{s.accent}</span>
          </h1>
          <p className="hs__text">{s.text}</p>
          <div className="hs__actions">
            <a href="https://wa.me/919621215156" style={{color:"#010736"}} className="hs__btn hs__btn--solid">
              Get Free Quote
            </a>
            <a href="tel:+91-9621215156"  className="hs__btn hs__btn--outline">
              Call Now
            </a>
          </div>
        </div>

        <div className="hs__gallery">
          <figure className="hs__card hs__card--main">
            <img src={s.main.src} alt={s.main.label} />
            <figcaption>{s.main.label}</figcaption>
          </figure>

          <div
            className={`hs__side ${s.side.length === 1 ? "hs__side--single" : ""}`}
          >
            {s.side.map((item) => (
              <figure className="hs__card" key={item.label}>
                <img src={item.src} alt={item.label} />
                <figcaption>{item.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>

      <button
        type="button"
        className="hs__arrow hs__arrow--next"
        onClick={next}
        aria-label="Next slide"
      >
        ›
      </button>

      <div className="hs__dots" role="tablist" aria-label="Choose slide">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Go to slide ${i + 1}`}
            className={`hs__dot ${i === index ? "is-active" : ""}`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </section>
  );
}
