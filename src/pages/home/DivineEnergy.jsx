// Edit the text and the WhatsApp number here.
const CONTENT = {
  title: "Together, let's take care of your body, mind, and soul.",
  text: "Allowing spiritual energy to permeate your daily existence will enlighten and inspire you. To begin experiencing the enjoyment and fulfillment that yagyas bring, you can enrolll in any of our programs.",
  button: "Chat on WhatsApp",
  whatsappNumber: "919621215156",
  message: "Hi, I want to know the right machine setup for my daily roti requirement.",
};

const css = `
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap');

.du-wrap, .du-wrap * { box-sizing: border-box; }
.du-wrap {
  position: relative;
  overflow: hidden;
  width: 100%;
  padding: clamp(44px, 7vw, 76px) clamp(16px, 4vw, 32px);
  font-family: 'Poppins', 'Noto Sans Devanagari', system-ui, sans-serif;
  text-align: center;
  background: linear-gradient(135deg, #E05318 0%, #ec7e4f 50%, #FF7722 100%);
}

/* soft background design */
.du-wrap::before, .du-wrap::after {
  content: "";
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}
.du-wrap::before {
  width: clamp(220px, 30vw, 420px); aspect-ratio: 1;
  top: -35%; left: -6%;
  background: radial-gradient(circle, #ffffff40, transparent 70%);
}
.du-wrap::after {
  width: clamp(240px, 34vw, 480px); aspect-ratio: 1;
  bottom: -55%; right: -8%;
  background: radial-gradient(circle, #0a3d221f, transparent 70%);
}

.du-inner { position: relative; z-index: 1; max-width: 620px; margin: 0 auto; }

.du-title {
  margin: 0 0 14px;
  color: #000000;
  font-size: clamp(26px, 4.6vw, 40px);
  font-weight: 700;
  line-height: 1.25;
}
.du-text {
  margin: 0 auto 24px;
  max-width: 540px;
  color: #ffffff;
  font-size: clamp(15px, 2vw, 17px);
  line-height: 1.75;
}
.du-btn {
  display: inline-block;
  padding: 15px 34px;
  border-radius: 999px;
  background: #E05318;
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  text-decoration: none;
  box-shadow: 0 8px 20px #0a3d2240;
  transition: transform .2s, background .2s;
}
.du-btn:hover { background: #0f5a33; transform: translateY(-2px); }

@media (max-width: 480px) {
  .du-btn { display: block; width: 100%; max-width: 320px; margin: 0 auto; padding: 14px 20px; }
}
`;

export default function DivyaUrjaSection() {
  const href = `https://wa.me/${CONTENT.whatsappNumber}?text=${encodeURIComponent(CONTENT.message)}`;

  return (
    <section className="du-wrap">
      <style>{css}</style>
      <div className="du-inner">
        <h2 className="du-title">{CONTENT.title}</h2>
        <p className="du-text">{CONTENT.text}</p>
        <a className="du-btn" href={href} target="_blank" rel="noreferrer">
          {CONTENT.button}
        </a>
      </div>
    </section>
  );
}