
// 9 YouTube iframes, in the same order as the screenshots.
const css = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&display=swap');

.jb-section {
  box-sizing: border-box;
  width: 100%;
  padding: clamp(40px, 7vw, 88px) clamp(16px, 4vw, 48px);
  background-color: #1a0b2e;
  background-image:
    radial-gradient(1px 1px at 20px 30px, #ffffffb0 50%, transparent 51%),
    radial-gradient(1.5px 1.5px at 130px 90px, #ffd98a99 50%, transparent 51%),
    radial-gradient(ellipse at 12% 8%, #6b1d5ccc, transparent 55%),
    radial-gradient(ellipse at 90% 85%, #0f5c6ecc, transparent 55%);
  background-size: 190px 170px, 260px 230px, 100% 100%, 100% 100%;
}

.jb-title {
  margin: 0 0 clamp(28px, 5vw, 56px);
  text-align: center;
  color: #fff4dc;
  font: 600 clamp(28px, 4.5vw, 48px)/1.2 'Cormorant Garamond', Georgia, serif;
}

.jb-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(18px, 2.5vw, 36px);
  max-width: 1360px;
  margin: 0 auto;
}

.jb-card {
  padding: 10px;
  background: #fff;
  border: 3px solid #e2561b;
  box-shadow: 0 10px 28px #00000066;
}

.jb-card iframe {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  border: 0;
}

@media (max-width: 1024px) {
  .jb-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

@media (max-width: 640px) {
  .jb-grid { grid-template-columns: minmax(0, 1fr); }
  .jb-card { padding: 6px; }
}
`;

export default function JamesBrahaYouTube() {
  return (
    <>
      <section className="jb-section">
        <style>{css}</style>
        <h2 className="jb-title" style={{ fontSize: "" }}>Shrimad Bhagwat Katha | Shreeji Yagya Foundation</h2>
        <div className="jb-grid">
          <div className="jb-card">
            <iframe width={560} height={215} src="https://www.youtube-nocookie.com/embed/lxnMZ7pCiq4?si=2jfD2NDk5BfQRAJX" title="YouTube video player" frameBorder={0} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />

          </div>

          <div className="jb-card">
         <iframe width={560} height={215} src="https://www.youtube-nocookie.com/embed/OmLgJLVQiQM?si=LfnWpFbsCgUN_CGB" title="YouTube video player" frameBorder={0} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />

          </div>

          <div className="jb-card">
         <iframe width={560} height={215} src="https://www.youtube-nocookie.com/embed/lN42aOA7PMU?si=RY2LjQLfEJagwunm" title="YouTube video player" frameBorder={0} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
          </div>

          <div className="jb-card">
           <iframe width={560} height={215} src="https://www.youtube-nocookie.com/embed/ldJ7BVyX2CM?si=hR1RZ_gNLLa3RBvU" title="YouTube video player" frameBorder={0} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
          </div>

          <div className="jb-card">
          <iframe width={560} height={215} src="https://www.youtube-nocookie.com/embed/5oB7-lf7CXg?si=InE-KBe2ILKeWPGQ" title="YouTube video player" frameBorder={0} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
          </div>

          <div className="jb-card">
          <iframe width={560} height={215} src="https://www.youtube-nocookie.com/embed/bRZtEilCWhE?si=kH5pRWbKbFBu7JOy" title="YouTube video player" frameBorder={0} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />


          </div>

          <div className="jb-card">
         <iframe width={560} height={215} src="https://www.youtube-nocookie.com/embed/6DQObdukJwc?si=lOxiIEsh0JFt8-4F" title="YouTube video player" frameBorder={0} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
          </div>
        </div>
      </section>
    </>

  );
}