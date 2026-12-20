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
        <section className="jb-section">
            <style>{css}</style>
            <h2 className="jb-title" style={{fontSize:""}}>YouTube channel for the Shreeji Yagya Foundation</h2>
            <div className="jb-grid">
                <div className="jb-card">
                    <iframe width={560} height={215} src="https://www.youtube-nocookie.com/embed/tY5rXxzgEls?si=L4hqoe1fsPzbtnxK" title="YouTube video player" frameBorder={0} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
                </div>

                <div className="jb-card">
                    <iframe width={560} height={215} src="https://www.youtube-nocookie.com/embed/YBya0H2OmS4?si=5aNj8275K_BOi7Kf" title="YouTube video player" frameBorder={0} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
                </div>

                <div className="jb-card">
                    <iframe width={560} height={215} src="https://www.youtube-nocookie.com/embed/CxCBB16btrI?si=q3UMipObscof08gb" title="YouTube video player" frameBorder={0} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
                </div>

                <div className="jb-card">
                    <iframe width={560} height={215} src="https://www.youtube-nocookie.com/embed/9HZx9OwcqDM?si=o2HA_ni4r1Tr_7mY" title="YouTube video player" frameBorder={0} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
                </div>

                <div className="jb-card">
                   <iframe width={560} height={215} src="https://www.youtube-nocookie.com/embed/KdHXzb87KwQ?si=M9sBEg5hDBkqeuDX" title="YouTube video player" frameBorder={0} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
                </div>

                <div className="jb-card">
                   <iframe width={560} height={215} src="https://www.youtube-nocookie.com/embed/deqJrQ8mIf8?si=yVuEPrH9hMZoXLuh" title="YouTube video player" frameBorder={0} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />

                </div>

                <div className="jb-card">
                    <iframe width={560} height={215} src="https://www.youtube-nocookie.com/embed/QcMo3SbXnc0?si=yPF7jt3Pk4izWwSF" title="YouTube video player" frameBorder={0} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
                </div>

                <div className="jb-card">
                  <iframe width={560} height={215} src="https://www.youtube-nocookie.com/embed/gXgix4E9Q94?si=pyNV0zZs_c2kn5YF" title="YouTube video player" frameBorder={0} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />

                </div>

                <div className="jb-card">
                 <iframe width={560} height={215} src="https://www.youtube-nocookie.com/embed/91ohTLbd9p4?si=cXqiqY8YsZJi_Qks" title="YouTube video player" frameBorder={0} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
                </div>
            </div>
        </section>
    );
}