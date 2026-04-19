import { useState, useContext } from "react";
import { THEME as t } from "../theme";
import { LanguageContext, T } from "../i18n";
import { PHOTOS } from "../data";
import GoldDivider from "./GoldDivider";

export default function Gallery() {
  const [selected, setSelected] = useState(null);
  const { lang } = useContext(LanguageContext);
  const tx = T[lang].gallery;

  return (
    <section id="gallery" style={{ background: t.bgAlt, padding: "120px 48px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <p style={{ fontFamily: "Jost", fontSize: 11, letterSpacing: "0.4em", textTransform: "uppercase", color: t.gold, marginBottom: 20 }}>{tx.label}</p>
          <h2 style={{ fontFamily: "Cormorant Garamond", fontSize: "clamp(36px, 4vw, 56px)", fontWeight: 300, color: t.text, marginBottom: 16 }}>{tx.heading}</h2>
          <GoldDivider />
        </div>
        <div style={{ columns: "3 300px", gap: 16 }}>
          {PHOTOS.map((p, i) => (
            <div key={i} style={{ breakInside: "avoid", marginBottom: 16, overflow: "hidden", cursor: "pointer", position: "relative" }}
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
    </section>
  );
}
