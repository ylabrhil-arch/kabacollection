import { useState, useContext } from "react";
import { THEME as t } from "../theme";
import { LanguageContext, T } from "../i18n";
import { PHOTOS } from "../data";
import GoldDivider from "./GoldDivider";
import { useScrollReveal } from "../hooks/useScrollReveal";

export default function Gallery() {
  const [selected, setSelected] = useState(null);
  const { lang } = useContext(LanguageContext);
  const tx = T[lang].gallery;
  const [headRef, headVisible] = useScrollReveal();
  const [gridRef, gridVisible] = useScrollReveal();

  return (
    <section id="gallery" className="gallery-section">
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div ref={headRef} className={`reveal from-up${headVisible ? " visible" : ""}`} style={{ textAlign: "center", marginBottom: 64 }}>
          <p style={{ fontFamily: "Jost", fontSize: 11, letterSpacing: "0.4em", textTransform: "uppercase", color: t.gold, marginBottom: 20 }}>{tx.label}</p>
          <h2 style={{ fontFamily: "Cormorant Garamond", fontSize: "clamp(32px, 4vw, 56px)", fontWeight: 300, color: t.text, marginBottom: 16 }}>{tx.heading}</h2>
          <GoldDivider />
        </div>
        <div ref={gridRef} className="gallery-grid">
          {PHOTOS.map((p, i) => (
            <div
              key={i}
              className={`gallery-item reveal from-up delay-${Math.min(i + 1, 5)}${gridVisible ? " visible" : ""}`}
              onClick={() => setSelected(p)}
              onMouseEnter={e => e.currentTarget.querySelector("img").style.transform = "scale(1.04)"}
              onMouseLeave={e => e.currentTarget.querySelector("img").style.transform = "scale(1)"}
            >
              <img src={p.src} alt={p.alt} style={{ width: "100%", display: "block", transition: "transform 0.6s ease" }} />
            </div>
          ))}
        </div>
      </div>

      {selected && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.9)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}
          onClick={() => setSelected(null)}>
          <img src={selected.src} alt={selected.alt} style={{ maxHeight: "90vh", maxWidth: "90vw", objectFit: "contain" }} />
          <button onClick={() => setSelected(null)} style={{ position: "absolute", top: 32, right: 32, background: "none", border: "1px solid #ffffff40", color: "white", width: 44, height: 44, cursor: "pointer", fontFamily: "Jost", fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center" }}>×</button>
        </div>
      )}

      <style>{`
        .gallery-section {
          background: ${t.bgAlt};
          padding: 120px 48px;
        }
        .gallery-grid {
          columns: 3 300px;
          gap: 16px;
        }
        .gallery-item {
          break-inside: avoid;
          margin-bottom: 16px;
          overflow: hidden;
          cursor: pointer;
          position: relative;
        }
        @media (max-width: 768px) {
          .gallery-section { padding: 80px 16px; }
          .gallery-grid { columns: 2; gap: 10px; }
          .gallery-item { margin-bottom: 10px; }
        }
        @media (max-width: 480px) {
          .gallery-grid { columns: 1; }
        }
      `}</style>
    </section>
  );
}
