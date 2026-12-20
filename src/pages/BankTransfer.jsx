
// Image shown on the right side. Replace this URL with any image you like.
const ABOUT_IMAGE_URL =
    "https://res.cloudinary.com/v1o0fjlv/image/upload/v1797396066/Shreeji_Yagya_Foundation_QR_Poster.webp";

const PAGE_URL = "https://shreejiyagyafoundation.com/mr.-matthias-aurelian";
const WHATSAPP =
    "https://wa.me/919621215156?text=Capturing beautifufl memories, spiritual experiences, and our shared journey at Shreeji Ashram, India.";

const whatWeMake = [
    ["Bank Name: ", "Axis Bank"],
    ["Account Holder Name: ", "Gaurav Dwivedi"],
    ["Account Number: ", "914010049224040"],
    ["IFSC Code: ", "UTIB0002520"],
    ["Account Type: ", "Savings Account"],
];

const whyChoose = [
    ["Bank Name:- ", "Axis Bank"],
    ["Primary Account Holder:-", " Gaurav Dwivedi"],
    [" Account Number:-", "920020035775484"],
    ["IFSC Code:-", "UTIB0000202"],
    [" Account Type:-", "Current Account"],

];

const socials = [
    ["Please share your payment receipt for confirmation."],
   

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
                    <h1 className="ab-title" style={{ fontSize: "22px" }}><b>Bank Account Details for Donations & Yagya Bookings</b></h1>

                    <div className="ab-content">
                        {/* Intro text (left) + image (right) */}
                        <div className="ab-intro">
                            <div>
                                <p>
                                    You can make payments for Yagya bookings, spiritual ceremonies, and contributions to Shreeji Yagya Foundation through the bank account details provided below.

                                    {/* We sincerely appreciate your trust and support. Your contribution helps us continue our sacred Vedic traditions and spiritual services. */}
                                </p>
                                
                            </div>
                            <img
                                className="ab-img"
                                src={ABOUT_IMAGE_URL}
                                alt="Automatic roti making machine by Athak Technology"
                                loading="lazy"
                            />
                        </div>

                        <h2 className="ab-h2"> 🏦 Bank Details </h2>
                        <ul className="ab-list">
                            {whatWeMake.map(([name, text]) => (
                                <li key={name}>
                                    🏛️ <b>{name}</b> – {text}
                                </li>
                            ))}
                        </ul>
                        <h2 className="ab-h2">🔢 Bank Details</h2>


                        <div className="ab-why">
                            {whyChoose.map(([icon, bold, rest]) => (
                                <div key={bold}>
                                    {icon} <b>{bold}</b> {rest}
                                </div>
                            ))}
                        </div>

                        {/* <p className="ab-p">
                            <b>Mr. Matthias Aurelian</b> – Shreeji Yagya Foundation
                        </p> */}

                        <h2 className="ab-h2">🏦 PayPal – International Payments</h2>
                        <div className="ab-contact">
                            <p>
                                <b>Fast, Secure & Convenient Online Payments</b>
                            </p>
                            {/* <p>
                                🏛️ For international Yagya bookings, spiritual ceremonies, and donations, you can conveniently make payments through PayPal using our official payment email address.
                            </p> */}
                           
                            <p>
                                📧 PayPal Account Email: <a href="mailto:ptgauravdwivedi37@gmail.com">ptgauravdwivedi37@gmail.com</a>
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
        </>

    );
}
