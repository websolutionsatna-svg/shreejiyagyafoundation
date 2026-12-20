import GalleryMatthias from "./GalleryMatthias";

// Image shown on the right side. Replace this URL with any image you like.
const ABOUT_IMAGE_URL =
    "https://res.cloudinary.com/v1o0fjlv/image/upload/v1797080678/Matthias_Aurelian.jpg";

const PAGE_URL = "https://shreejiyagyafoundation.com/mr.-matthias-aurelian";
const WHATSAPP =
    "https://wa.me/919621215156?text=Capturing beautiful memories, spiritual experiences, and our shared journey at Shreeji Ashram, India.";

const whatWeMake = [
    ["Matthias holds a", "Bachelor's degree in Medialogy and a Master's degree in Interactive Digital Media from Aalborg University, Denmark."],
    ["", "Professionally, he works in social education and care, supporting adults with complex developmental needs. In addition to his professional work, he is involved in photography, adult education, public lectures, and digital communication."],
    ["", "His combination of educational experience, media knowledge, and personal understanding of Vedic traditions allows him to contribute to cross-cultural communication between Denmark, India, and the international community."],
    ["His Role at Shreeji Yagya Foundation", "Through his longstanding friendship with Pandit Gaurav Dwivedi and his firsthand experiences at Shreeji Ashram, Matthias wishes to help international visitors, particularly those from Denmark and other European countries, discover more about the Ashram and its traditional spiritual environment."],
    ["", "As the Danish Contact & Cultural Liaison, he helps interested visitors understand the Ashram's atmosphere, cultural traditions, Vedic practices, and retreat experiences."],
];

const whyChoose = [
    ["🏅", "Connecting Cultures. Sharing Experiences. Preserving Vedic Heritage."],

];

const socials = [
    ["YouTube", "https://www.youtube.com/@gauravdwivedi8481"],
    ["Instagram", "https://www.instagram.com/gaurav_sharan_ji_maharaj_?lqvp=MW9lYzBvZ291eGNlcA%3D%3D"],
    ["Facebook", "https://www.facebook.com/gaurav.dwivedi.77770?rdid=S33azOzLxkt1kmIN&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1ZKsq613Td%2F#"],

];

const shares = [
    ["WhatsApp", `https://wa.me/?text=${PAGE_URL}`, "#25d366"],
    ["Facebook", `https://www.facebook.com/sharer/sharer.php?u=${PAGE_URL}`, "#1877f2"],
    // ["Instagram", `https://www.instagram.com/intent/tweet?url=${PAGE_URL}`, "#000"],

];

const css = `
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');

.ab-wrap, .ab-wrap * { box-sizing: border-box; }
.ab-wrap {
  --green: #E05318;
  --green-dark: #E05318;
  --gold: #f4f3ec;
  --text: #1c2a22;
  width: 100%;
  padding: clamp(24px, 5vw, 64px) clamp(12px, 3vw, 32px);
  font-family: 'Poppins', system-ui, sans-serif;
  color: var(--text);
  background-color: #f4f3ec;
  background-image:
    radial-gradient(circle at 8% 6%, #0a3d2226, transparent 38%),
    radial-gradient(circle at 94% 92%, #f0b42933, transparent 40%),
    radial-gradient(#0a3d2214 1.2px, transparent 1.4px);
  background-size: 100% 100%, 100% 100%, 22px 22px;
}

.ab-card {
  max-width: 1140px;
  margin: 0 auto;
  padding: clamp(20px, 4vw, 40px);
  background: #fff;
  border: 1px solid #e6e4d8;
  border-radius: 24px;
  box-shadow: 0 12px 40px #0a3d2217;
}

.ab-title {
  margin: 0 0 clamp(16px, 3vw, 28px);
  color: var(--green);
  font-size: clamp(32px, 5vw, 48px);
  font-weight: 700;
  line-height: 1.15;
}

.ab-content { max-width: 860px; margin: 0 auto; }

/* Intro: text on the left, image on the right */
.ab-intro {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
  gap: clamp(20px, 3vw, 36px);
  align-items: center;
  margin-bottom: 8px;
}
.ab-intro p { margin: 0 0 16px; font-size: 17px; line-height: 1.8; }
.ab-intro p:last-child { margin-bottom: 0; }
.ab-img {
  width: 100%;
//   aspect-ratio: 4 / 3;
  object-fit: cover;
  display: block;
  border-radius: 18px;
  border: 4px solid #E05318;
  box-shadow: 0 14px 30px #0a3d2233;
}

.ab-h2 {
  margin: 34px 0 12px;
  padding-left: 14px;
  border-left: 6px solid var(--gold);
  color: var(--green);
  font-size: clamp(21px, 3vw, 26px);
  font-weight: 700;
}
.ab-p { margin: 0 0 12px; font-size: 17px; line-height: 1.8; }
.ab-p a, .ab-link { color: var(--green); font-weight: 700; text-decoration: none; }
.ab-p a:hover { text-decoration: underline; }

.ab-list { margin: 0; padding-left: 22px; }
.ab-list li { margin-bottom: 10px; font-size: 17px; line-height: 1.75; }

.ab-why { display: grid; gap: 10px; }
.ab-why div {
  padding: 12px 18px;
  border: 1px solid #dcdad0;
  border-left: 6px solid var(--gold);
  border-radius: 12px;
  background: #fff;
  font-size: 17px;
}

.ab-contact {
  padding: 20px 22px;
  border-radius: 18px;
  background: var(--green);
  color: #fff;
  font-size: 17px;
  line-height: 1.7;
}
.ab-contact p { margin: 0 0 10px; overflow-wrap: anywhere; }
.ab-contact a { color: var(--gold); font-weight: 600; text-decoration: none; }
.ab-wa {
  display: block;
  margin-top: 14px;
  padding: 14px;
  border-radius: 999px;
  background: #25d366;
  color: #fff !important;
  text-align: center;
  font-weight: 700;
}

.ab-follow { margin-top: 24px; }
.ab-follow strong { display: block; margin-bottom: 8px; color: var(--green); font-size: 17px; }
.ab-follow a { color: var(--text); text-decoration: none; margin-right: 4px; }
.ab-follow a:hover { color: var(--green); text-decoration: underline; }

.ab-share {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-top: 28px;
  padding-top: 20px;
  border-top: 1px solid #e3e1d6;
}
.ab-share span { color: var(--green); font-weight: 700; font-size: 15px; }
.ab-share a {
  padding: 7px 16px;
  border-radius: 999px;
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
}

@media (max-width: 820px) {
  .ab-intro { grid-template-columns: minmax(0, 1fr); }
//   .ab-img { aspect-ratio: 16 / 10; }
}
@media (max-width: 480px) {
  .ab-card { border-radius: 16px; }
  .ab-intro p, .ab-p, .ab-list li, .ab-why div, .ab-contact { font-size: 15.5px; }
}
`;

export default function AthakAbout() {
    return (

        <>
            <section className="ab-wrap">
                <style>{css}</style>

                <div className="ab-card">
                    <h1 className="ab-title"><b>Mr. Matthias Aurelian</b></h1>

                    <div className="ab-content">
                        {/* Intro text (left) + image (right) */}
                        <div className="ab-intro">
                            <div>
                                <p style={{textAlign:"justify"}}>
                                    🏭  Danish Contact & Cultural Liaison
                                    <b> Transcendental Meditation Practitioner · Educator · Media & Digital Communication</b> Mr. Matthias Aurelian is based in Denmark and has a lifelong connection to Transcendental Meditation (TM) and the Vedic tradition.
                                    His connection to meditation began within his family. Both of his parents learned Transcendental Meditation during the 1970s and later became practitioners of the advanced TM-Sidhi programme. Growing up in this environment, Matthias developed an early appreciation for meditation, Vedic knowledge, and the teachings of His Holiness Maharishi Mahesh Yogi.
                                </p>
                                <p style={{textAlign:"justify"}}>
                                    He learned Transcendental Meditation in 1997 and became a practitioner of the TM-Sidhi programme in 2008. He has also completed three additional advanced TM techniques, further deepening his personal engagement with meditation and spiritual development.
                                </p>
                            </div>
                            <img
                                className="ab-img"
                                src={ABOUT_IMAGE_URL}
                                alt="Automatic roti making machine by Athak Technology"
                                loading="lazy"
                            />
                        </div>

                        <h2 className="ab-h2">🚀 Connection with India & Shreeji Ashram</h2>
                        <p style={{textAlign:"justify"}} className="ab-p">
                            Matthias has maintained a close personal connection with Pandit Gaurav Dwivedi since 2014 and has visited Shreeji Ashram, India, on two occasions.
                        </p>
                        <p style={{textAlign:"justify"}} className="ab-p">
                            During his visits, he experienced firsthand the peaceful and spiritual atmosphere of the Ashram, the dedication of its Pandits, their daily meditation practices, and the traditional Vedic Yagya ceremonies that form an integral part of Ashram life.
                        </p>
                        <p style={{textAlign:"justify"}} className="ab-p">
                            These experiences have strengthened his appreciation for India's spiritual heritage, Sanatan Dharma, and the living traditions of Vedic culture.
                        </p>
                        <p style={{textAlign:"justify"}} className="ab-p">
                            Matthias also has personal experience with Ayurvedic wellness therapies, including participation in a traditional Panchakarma programme at a Maharishi Ayurveda centre in the Netherlands.
                        </p>

                        <h2 className="ab-h2">⚙️ Academic & Professional Background</h2>
                        <ul className="ab-list" style={{textAlign:"justify"}}>
                            {whatWeMake.map(([name, text]) => (
                                <li key={name}>
                                    ✅ <b>{name}</b> – {text}
                                </li>
                            ))}
                        </ul>
                        <p className="ab-p" style={{ marginTop: 16, textAlign:"justify" }}>
                            👉  His contribution is centred on personal experience, cultural exchange, communication, and helping people develop a better understanding of India's rich spiritual heritage.
                        </p>


                        <p className="ab-p" style={{textAlign:"justify"}}>
                            His role is independent and focused on cultural liaison and communication. He does not provide medical advice or assume responsibility for medical treatments or travel arrangements.
                        </p>

                        <div className="ab-why">
                            {whyChoose.map(([icon, bold, rest]) => (
                                <div key={bold}>
                                    {icon} <b>{bold}</b> {rest}
                                </div>
                            ))}
                        </div>

                        <h2 className="ab-h2">👤 Leadership</h2>
                        <p className="ab-p">
                            <b>Mr. Matthias Aurelian</b> – Shreeji Yagya Foundation
                        </p>

                        <h2 className="ab-h2">📞 Contact Us</h2>
                        <div className="ab-contact">
                            <p>
                                <b>Shreeji Yagya Foundation</b>
                            </p>
                            <p>
                                📍 Ranehi, Kothi, Madhya Pradesh 485666, satna, Madhya Pradesh 485666
                            </p>
                            <p>
                                📞 <a href="tel:+919621215156">+91 9621215156</a> (Call / WhatsApp)
                            </p>
                            <p>
                                📧 <a href="mailto:shreejiyagyafoundation@gmail.com">shreejiyagyafoundation@gmail.com</a>
                            </p>
                            <p>
                                🌐 <a href="https://shreejiyagyafoundation.com/">www.shreejiyagyafoundation.com</a>
                            </p>
                            <a className="ab-wa" href={WHATSAPP}>
                                💬 WhatsApp Us
                            </a>
                        </div>

                        <div className="ab-follow">
                            <strong>Follow Shreeji Yagya Foundation</strong>
                            {socials.map(([name, url], i) => (
                                <span key={name}>
                                    <a href={url} target="_blank" rel="noreferrer">
                                        {name}
                                    </a>
                                    {i < socials.length - 1 && " · "}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="ab-share">
                        <span>Share:</span>
                        {shares.map(([name, url, color]) => (
                            <a key={name} href={url} target="_blank" rel="noreferrer" style={{ background: color }}>
                                {name}
                            </a>
                        ))}
                    </div>
                </div>
            </section>
            <GalleryMatthias />
        </>

    );
}
