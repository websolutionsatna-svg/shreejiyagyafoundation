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
    heroImage = "https://res.cloudinary.com/v1o0fjlv/image/upload/v1795803705/1.jpg", // put your banner image in /public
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
                            About Us –  <span className="arch__grad">Shreeji Yagya Foundation</span>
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
                                At Shreeji Yagya Foundation, we offer a range of traditional Yagya services performed with devotion, dedication, and respect for Vedic rituals. Our aim is to preserve ancient Yagya traditions and provide meaningful ceremonial experiences for individuals, families, and special occasions.
                                A traditional Vedic ritual dedicated to the nine planetary deities, performed with the intention of seeking harmony, peace, and positive blessings.
                            </p>
                            <p className="arch__about">
                                A sacred Vedic Yagya performed with the chanting of the Gayatri Mantra, dedicated to spiritual wisdom, inner purity, positive thoughts, and divine blessings.
                                A traditional Vedic Yagya performed with the chanting of the Mahamrityunjaya Mantra, seeking Lord Shiva's blessings for peace, strength, well-being, and protection.
                            </p>

                            <p className="arch__about">
                                Celebrate birthdays with sacred Vedic rituals, prayers, and blessings for happiness, prosperity, good health, and a positive beginning to another year.
                                A traditional ceremony performed to seek positive energy, peace, harmony, and auspiciousness in homes, offices, and other spaces.
                                A special and elaborate Yagya ceremony organized with traditional Vedic rituals, sacred offerings, and devotional practices for a spiritually enriching experience.
                            </p>
                            <p className="arch__about">
                                We are dedicated exclusively to Yagya-related services, with a deep commitment to traditional Vedic practices, devotion, and the sacred significance of every ceremony.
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
                                <Link to="/contact-us">
                                    <button type="button" className="arch__btn arch__btn--primary" onClick={onExplore}>
                                        Contact Us →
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
            <Product />

            <ServicesSection />
            {/* <TeamSection /> */}



        </>





    );
}
