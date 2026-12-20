import React, { useEffect, useState } from "react";
// import "./HeroSection.css";
import { Link } from "react-router-dom";
import OurMission from "./OurMission";


/* ---------- Content (edit here) ---------- */
const typedWords = ["About Me – Pandit Gaurav Dwivedi"];

const chips = [
    // { icon: "⚡", label: "Custom LLMs" },
    // { icon: "🤖", label: "Autonomous Agents" },
    // { icon: "☁️", label: "Cloud Scale" },
    // { icon: "🔒", label: "SOC2 Ready" },
];

const stats = [
    // { icon: "📦", value: "148", label: "Projects Delivered", tone: "blue" },
    // { icon: "🌐", value: "30", label: "Global Clients", tone: "violet" },
    // { icon: "👤", value: "49", label: "AI Engineers", tone: "teal" },
];

const floaters = [
    // { cls: "f1", icon: "🖥️", text: "Web & Mobile Development" },
    // { cls: "f2", icon: "🧠", text: "AI Solutions" },
    // { cls: "f3", icon: "☁️", text: "Cloud Infrastructure" },
    // { cls: "f4", icon: "🏢", text: "Enterprise Software" },
];
// const dock = [
//     { icon: "📱", label: "Mobile Apps" },
//     { icon: "</>", label: "Web Apps" },
//     { icon: "🤖", label: "AI Agents" },
//     { icon: "☁️", label: "Cloud Solutions" },
// ];

/* Typewriter hook: types a word, waits, deletes it, moves to next */
function useTypewriter(words, typeMs = 90, deleteMs = 45, pauseMs = 1400) {
    const [w, setW] = useState(0);
    const [text, setText] = useState("");
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        const full = words[w];
        let t;
        if (!deleting && text === full) t = setTimeout(() => setDeleting(true), pauseMs);
        else if (deleting && text === "") { setDeleting(false); setW((w + 1) % words.length); }
        else
            t = setTimeout(
                () => setText(full.slice(0, text.length + (deleting ? -1 : 1))),
                deleting ? deleteMs : typeMs
            );
        return () => clearTimeout(t);
    }, [text, deleting, w, words, typeMs, deleteMs, pauseMs]);

    return text;
}

/* Built-in illustration, shown when no hero image is given (or it fails to load) */
function HeroVisual() {
    return (
        <div className="hero__visual" aria-hidden="true">
            <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1796896615/59.jpg" alt />
            {/* <div className="hero__orb">
                <span>Ai</span>
            </div> */}
            {floaters.map((f) => (
                <div key={f.cls} className={`hero__float ${f.cls}`}>
                    <i>{f.icon}</i> {f.text}
                </div>
            ))}
            {/* <div className="hero__panel">
                <small>Total Projects</small>
                <b>148+</b>
                <small>Client Satisfaction</small>
                <b>97%</b>
                <small>Global Clients</small>
                <b>30+</b>
            </div> */}
            {/* <div className="hero__dock">
                {dock.map((d) => (
                    <div key={d.label}><i>{d.icon}</i><span>{d.label}</span></div>
                ))}
            </div> */}
        </div>
    );
}

export default function DirectorsMessage({
    heroImage = "", // e.g. "/assets/img/hero-robot.png" (public folder). Empty = built-in illustration
    onExplore,
    onPortfolio,
}) {
    const typed = useTypewriter(typedWords);
    const [imgFailed, setImgFailed] = useState(false);

    return (
        <>
            {/* <div class="py-5 md:py-8">
                <div class="container">
                    <nav class="flex min-w-0" aria-label="Breadcrumb">
                        <ol class="inline-flex items-center gap-1 md:gap-2 rtl:space-x-reverse flex-wrap">
                            <li class="inline-flex items-center">
                                <Link to="/" class="inline-flex shrink-0 items-center text-sm font-medium text-black hover:text-fg-brand" style={{ color: "black" }}>Home
                                </Link>
                            </li>
                            <li class="inline-flex items-center">
                                <i class="fa-regular fa-angle-right me-2.5 shrink-0 text-sm" aria-hidden="true"></i>

                                <span aria-current="page" class="text-sm font-medium text-copy-muted inline-flex items-center" style={{ color: "black" }}>Director’s Message
                                </span>
                            </li>
                        </ol>
                    </nav>
                </div>
            </div> */}

            <section className="hero">
                {/* Background waves */}
                <svg className="hero__waves" viewBox="0 0 1440 700" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
                    <defs>
                        <linearGradient id="hw1" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0" stopColor="#3b82f6" stopOpacity=".55" />
                            <stop offset="1" stopColor="#6366f1" stopOpacity=".25" />
                        </linearGradient>
                        <linearGradient id="hw2" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0" stopColor="#93c5fd" stopOpacity=".05" />
                            <stop offset="1" stopColor="#60a5fa" stopOpacity=".45" />
                        </linearGradient>
                    </defs>
                    <path d="M560 700C700 520 760 300 980 190S1320 60 1440 20V700Z" fill="url(#hw1)" />
                    <path d="M700 700C820 560 900 380 1100 300S1360 220 1440 160V700Z" fill="url(#hw2)" />
                    <path d="M0 640C260 560 520 700 860 620S1240 560 1440 600V700H0Z" fill="#fff" opacity=".7" />
                </svg>

                <div className="hero__container">
                    {/* LEFT */}
                    <div className="hero__content">
                        <div className="hero__badges">
                            {/* <span className="hero__badge"><i className="hero__dot" /> Our Director's Message</span> */}
                            <span className="hero__badge hero__badge--iso">Founder & Managing Director – Shreeji Yagya Foundation</span>
                        </div>

                        <h1 className="hero__title">

                            <span className="hero__typed">
                                {typed}
                                <em className="hero__caret" />
                            </span>
                        </h1>

                        <p className="hero__lead">
                            My name is   <strong>Pandit Gaurav Dwivedi, </strong>  and I am the Founder and Managing Director of  <strong> and I am the Founder and Managing Director of Shreeji Yagya Foundation</strong> located in Satna, Madhya Pradesh, India. I come from a traditional Brahmin family with a rich heritage of Vedic knowledge, astrology, and spiritual practices.
                        </p>
                        <p className="hero__lead">
                            My grandfather was a renowned astrologer and also served as the Royal Priest of the Barauntha Royal Family. His spiritual wisdom, dedication to Vedic traditions, and deep understanding of astrology inspired me to follow the path of Vedic knowledge and spirituality.
                        </p>

                        <h1>Spiritual Journey & Guru Parampara</h1>
                          <p className="hero__lead">
                           During my stay in the sacred land of  <strong> Vrindavan, </strong> I devoted myself to studying the Shrimad Bhagavata Mahapurana and deepening my understanding of Vaishnava philosophy. 
                        </p>
                          <p className="hero__lead">
                            In 2014, I was blessed to receive <strong> Diksha (spiritual initiation) into the Nimbarka Sampradaya </strong> from my revered and most respected Diksha Guru, <strong>His Holiness Shri Shri Yagik Ratna Pandit Shri Vishnu Kant Shastri Ji Maharaj of Vrindavan.</strong>
                        </p>
                          <p className="hero__lead">
                           His Holiness is a distinguished scholar from a traditional Brahmin family, possessing profound knowledge of Vedic astrology, sacred scriptures, and Vedic rituals. Under his divine guidance and blessings, I have continued my spiritual journey, deepening my understanding of Sanatan Dharma and the timeless wisdom of the Vedic traditions.
                        </p>
                        <h1>Educational Background & Vedic Studies</h1>
                        <p className="hero__lead">
                            I completed my graduation from <strong> Mahatma Gandhi University, Chitrakoot, </strong> with a specialization in Philosophy.
                        </p>
                        <p className="hero__lead">
                            My journey into Vedic sciences continued at Maharishi Vedic Vigyan Vidya Peetham, where I studied the <strong> Transcendental Meditation (TM) Siddhi Programme, Vedic Astrology (Jyotish), and Vedic Yagya practices. </strong>
                        </p>
                        <p className="hero__lead">
                            I received Vedic education and training at various Maharishi institutions and spiritual centres, including Bhrigudham, Bhitora (Fatehpur), Prayagraj (Aril), Guna, and Brahmasthan, Madhya Pradesh.
                        </p>

                        <h1> Spiritual Journey & Guru Parampara</h1>
                        <p className="hero__lead">
                            During my stay in the sacred land of  <strong> Vrindavan, </strong> I devoted time to studying the Shrimad Bhagavata Mahapurana and deepening my understanding of Vaishnava philosophy.
                        </p>
                        <p className="hero__lead">
                            In 2015, I received spiritual initiation into the  <strong> Nimbarka Sampradaya, </strong> under the guidance of my revered Guru, <strong>Acharya Shri Vishnu Kant Shastri Ji.</strong>
                        </p>
                        <p className="hero__lead">
                            My Guru is a respected scholar from a traditional Brahmin family with profound knowledge of Vedic astrology, religious scriptures, and Vedic rituals. His guidance has played an important role in shaping my spiritual journey and understanding of Sanatan Dharma.
                        </p>
                        <p className="hero__lead">
                            Alongside my spiritual studies, I also gained practical experience in Ayurveda for approximately one year, including Ayurvedic massage therapies and traditional treatments such as Basti.
                        </p>
                        <ul className="hero__chips">
                            {chips.map((c) => (
                                <li key={c.label}><span>{c.icon}</span>{c.label}</li>
                            ))}
                        </ul>

                        <div className="hero__cta">
                            <button type="button" className="hero__btn hero__btn--primary" onClick={onExplore}>
                                Contact Us <span aria-hidden="true">→</span>
                            </button>
                            <button type="button" className="hero__btn hero__btn--ghost" onClick={onPortfolio}>
                                <span className="hero__play" aria-hidden="true"> 💬 </span>  Let’s Chat on WhatsApp
                            </button>
                        </div>

                        <div className="hero__stats">
                            {stats.map((s) => (
                                <div key={s.label} className="hero__stat">
                                    <span className={`hero__stat-ic hero__stat-ic--${s.tone}`}>{s.icon}</span>
                                    <div>
                                        <b>{s.value}<sup>+</sup></b>
                                        <small>{s.label}</small>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* RIGHT */}
                    <div className="hero__media">
                        {heroImage && !imgFailed ? (
                            <img src={heroImage} alt="AI-powered enterprise software" onError={() => setImgFailed(true)} />
                        ) : (
                            <HeroVisual />
                        )}
                    </div>
                </div>
            </section>

            <OurMission />
        </>
    );
}

