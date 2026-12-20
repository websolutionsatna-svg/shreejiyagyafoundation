import React from "react";
// import "./ArchitectsSection.css";
import { Link } from "react-router-dom";
import ServicesSection from "../about/ServicesSection";
import TeamSection from "../about/TeamSection";
import TestimonialsSection from "../about/TestimonialsSection";
import Product from "../product/Product";



const features = [
    // { icon: "🚀", tag: "Enterprise AI", title: "Cognitive AI & Neural Core" },
    // { icon: "⚡", tag: "Enterprise AI", title: "Cognitive AI & Neural Core" },
    // { icon: "⚡", tag: "Scalable Architecture", title: "High-Velocity Full-Stack", text: "Blazing fast web apps & cross-platform Flutter/React Native solutions engineered for peak performance." },
    // { icon: "☁️", tag: "DevOps & Cloud", title: "Cloud Native & 99.99% Uptime", text: "Robust AWS infrastructure, Docker containerization, and microservices built for zero downtime.", highlight: true },
    // { icon: "🛡️", tag: "Security & QA", title: "Bank-Grade Security Standards", text: "End-to-end encryption, strict compliance, and rigorous QA benchmarking across every build." },
];

const stats = [
    { icon: "🏛️", value: "2020", label: "Founded In Satna" },
    { icon: "🚀", value: "1800+", label: "Satisfied client" },
    { icon: "⚡", value: "99.9%", label: "Our Teams" },
    { icon: "🏅", value: "18+", label: "Our Award recognitions" },
];

const techStack = [
    "Next.js 16", "React.js", "Flutter", "Node.js", "Python AI", "TensorFlow",
    "PostgreSQL", "MongoDB", "AWS Cloud", "Docker", "Firebase", "GraphQL",
];

export default function HomeAbout({
    heroImage = "https://res.cloudinary.com/v1o0fjlv/image/upload/v1797735790/ShriJi_Ashram_Retreat_Pricing_Guide.webp", // put your banner image in /public
    onExplore,
    onContact,
}) {
    return (

        <>
            <section className="arch" style={{ marginTop: "-60px" }}>
                <div className="arch__container">
                    {/* Heading */}
                    <header className="arch__head">
                        <span className="arch__pill">Shreeji Yagya Foundation</span>
                        <h2 className="arch__title">
                            SHRIJI AASHRAM –  <span className="arch__grad">RETREAT PRICING</span>
                        </h2>
                    </header>

                    <div className="arch__grid">
                        {/* Left column */}
                        <div className="arch__left">
                            <div className="arch__media">
                                <img src={heroImage} alt="AI Apps Private Limited – Building Smart Solutions" />
                                {/* <iframe width="300" height="315" src="https://www.youtube-nocookie.com/embed/l1qg6KCdZjs?si=wT5ugGR4OuRq64rn" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe> */}
                                {/* <span className="arch__live">
                                    <i /> AI Core v5.2 Active
                                </span> */}
                                {/* <div className="arch__iso">
                                    <span className="arch__iso-ic">🛡️</span>
                                    <div>
                                        <strong>ISO 9001 Certified</strong>
                                        <small>Enterprise Grade Security</small>
                                    </div>
                                </div> */}
                                {/* <img src="../assets/img/Glossy Gold 10-Year Anniversary Emblem.png" alt="Grocery store home" style={{ height: "140px", width: "140px", marginBottom: "-120px" }} /> */}

                            </div>

                            {/* <div className="arch__stats">
                                {stats.map((s) => (
                                    <div className="arch__stat" key={s.label}>
                                        <span className="arch__stat-ic">{s.icon}</span>
                                        <b>{s.value}</b>
                                        <small>{s.label}</small>
                                    </div>
                                ))}
                            </div> */}
                        </div>

                        {/* Right column */}
                        <div className="arch__right">
                            {/* <h3>Crafting Scalable, Intelligent & Impactful Software Since 2016</h3> */}
                            <p className="arch__about">
                                <b>Currency Conversion:</b>1 USD ≈ 6.815 DKK
                                <h1>8-Night Retreat – Ashram Accommodation</h1>
                                <p> ● Single Occupancy: $1,600 (≈ 10,904 DKK)</p>
                                <p> ● Double Occupancy (2 People Sharing): $3,000 (≈ 20,445 DKK)</p>
                                <h1>11-Night Retreat – Ashram Accommodation</h1>
                                <p> ● Single Occupancy: $2,300 (≈ 15,674 DKK)</p>
                                <p> ● Double Occupancy (2 People Sharing): $4,400 (≈ 29,986 DKK)</p>
                                <h1>8-Night Retreat – Hotel Accommodation</h1>
                                <p> ● Single Occupancy: $2,400 (≈ 16,356 DKK)</p>
                                <h1>11-Night Retreat – Hotel Accommodation</h1>
                                <p>  ● Single Occupancy: $3,400 (≈ 23,171 DKK)</p>
                                <p>Hotel packages include an additional $100 per night for accommodation and daily transportation.</p>
                                <h1>What's Included</h1>
                                <p>  ● Comfortable accommodation and daily meals</p>
                                <p>  ● Ayurvedic wellness treatments </p>
                                <p>  ● Yoga, meditation and spiritual activities</p>
                                <p>  ● Airport transfers from Khajuraho</p>
                                <p>  ● Planned excursions and sightseeing</p>
                                <p>  ● PayPal transaction fees</p>

                            </p>

                            <p className="arch__about">
                                <b>Additional Retreat Experiences</b>
                                <p>
                               <b>Ayurvedic Therapy & Massage:</b>Traditional Ayurvedic wellness treatments and relaxing therapeutic massages for rejuvenation, relaxation and overall well-being.
                                </p>
                               <p>
                                <b>Sightseeing & Excursions:</b>Guided visits to two selected local attractions, offering an opportunity to explore the cultural, spiritual and natural beauty of the region.
                               </p>
                            </p>

                            <div className="arch__features">
                                {features.map((f) => (
                                    <article
                                        key={f.title}
                                        className={`arch__card${f.highlight ? " arch__card--hl" : ""}`}
                                    >
                                        <div className="arch__card-top">
                                            <span className="arch__card-ic">{f.icon}</span>
                                            {/* <span className="arch__tag">{f.tag}</span> */}
                                        </div>
                                        <h4>{f.title}</h4>
                                        <p>{f.text}</p>
                                    </article>
                                ))}
                            </div>

                            {/* <div className="arch__tech">
                                <div className="arch__tech-head">
                                    <strong>🛠️ Core Technology Stack:</strong>
                                    <small>Cross-platform • AI Native • Cloud Ready</small>
                                </div>
                                <ul>
                                    {techStack.map((t) => (
                                        <li key={t}>{t}</li>
                                    ))}
                                </ul>
                            </div> */}

                            <div className="arch__cta">
                                <Link to="mailto:shreejiyagyafoundation@gmail.com">
                                    <button type="button" className="arch__btn arch__btn--primary" onClick={onExplore}>
                                        Book on Email →
                                    </button>
                                </Link>
                                <Link to="https://wa.me/+919621215156">
                                    <button type="button" className="arch__btn arch__btn--ghost" onClick={onContact}>
                                        💬 Let’s Chat on WhatsApp
                                    </button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>



        </>





    );
}
