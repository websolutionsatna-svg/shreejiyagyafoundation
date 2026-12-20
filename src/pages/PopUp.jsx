import { useEffect, useState } from "react";

// ---- Edit these ----
const POPUP_IMAGE = "https://res.cloudinary.com/v1o0fjlv/image/upload/v1797407842/Lalita_Tripura_Sundari_Yagya_Celebration.webp"; // image URL or file in public/images/
const POPUP_ALT = "Special offer";
const POPUP_LINK = ""; // optional: page to open when the image is clicked ("" = no link)
const SHOW_DELAY_MS = 0; // 0 = appears as soon as the page opens
const SHOW_ONCE_PER_SESSION = false; // true = don't show again until the browser tab is closed
// --------------------

const css = `
.ip-overlay {
  position: fixed; inset: 0; z-index: 9999;
  display: flex; align-items: center; justify-content: center;
  padding: 20px;
  background: rgba(8, 20, 14, 0.72);
  backdrop-filter: blur(3px);
  animation: ip-fade .3s ease;
}
.ip-box {
  position: relative;
  max-width: min(92vw, 560px);
  max-height: 88vh;
  animation: ip-pop .35s cubic-bezier(.2, .9, .3, 1.2);
}
.ip-box img {
  display: block;
  width: auto; height: auto;
  max-width: 100%; max-height: 88vh;
  border-radius: 18px;
  border: 4px solid #f0b429;
  box-shadow: 0 24px 60px rgba(0, 0, 0, .5);
  background: #fff;
}
.ip-close {
  position: absolute; top: -14px; right: -14px; z-index: 1;
  width: 40px; height: 40px;
  border: 3px solid #fff; border-radius: 50%;
  background: #FF7722; color: #fff;
  font: 700 20px/1 system-ui, sans-serif;
  cursor: pointer; box-shadow: 0 6px 16px rgba(0, 0, 0, .4);
}
.ip-close:hover { background: #e05318; }

@keyframes ip-fade { from { opacity: 0; } to { opacity: 1; } }
@keyframes ip-pop { from { opacity: 0; transform: scale(.85); } to { opacity: 1; transform: scale(1); } }

@media (max-width: 480px) {
  .ip-overlay { padding: 14px; }
  .ip-box { max-width: 94vw; }
  .ip-box img { border-radius: 14px; border-width: 3px; }
  .ip-close { top: -10px; right: -6px; width: 36px; height: 36px; font-size: 18px; }
}
`;

export default function ImagePopup() {
  const [open, setOpen] = useState(false);

  // open on page load
  useEffect(() => {
    try {
      if (SHOW_ONCE_PER_SESSION && sessionStorage.getItem("popupSeen")) return;
    } catch (e) { /* storage not available */ }
    const t = setTimeout(() => setOpen(true), SHOW_DELAY_MS);
    return () => clearTimeout(t);
  }, []);

  const close = () => {
    setOpen(false);
    try { sessionStorage.setItem("popupSeen", "1"); } catch (e) { /* ignore */ }
  };

  // Esc key closes + page behind does not scroll
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open) return null;

  const image = <img src={POPUP_IMAGE} alt={POPUP_ALT} />;

  return (
    <div className="ip-overlay" onClick={close} role="dialog" aria-modal="true" aria-label={POPUP_ALT}>
      <style>{css}</style>
      <div className="ip-box" onClick={(e) => e.stopPropagation()}>
        <button className="ip-close" onClick={close} aria-label="Close">✕</button>
        {POPUP_LINK ? (
          <a href={POPUP_LINK} target="_blank" rel="noreferrer">{image}</a>
        ) : (
          image
        )}
      </div>
    </div>
  );
}