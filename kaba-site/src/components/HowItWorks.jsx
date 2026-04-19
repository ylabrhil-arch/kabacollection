import { useContext } from "react";
import { THEME as t } from "../theme";
import { LanguageContext, T } from "../i18n";
import GoldDivider from "./GoldDivider";

export default function HowItWorks() {
  const { lang } = useContext(LanguageContext);
  const tx = T[lang].how;

  return (
    <section id="how-it-works" style={{ background: t.bg, padding: "120px 48px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", textAlign: "center" }}>
        <p style={{ fontFamily: "Jost", fontSize: 11, letterSpacing: "0.4em", textTransform: "uppercase", color: t.gold, marginBottom: 20 }}>{tx.label}</p>
        <h2 style={{ fontFamily: "Cormorant Garamond", fontSize: "clamp(36px, 4vw, 56px)", fontWeight: 300, color: t.text, marginBottom: 16 }}>{tx.heading}</h2>
        <GoldDivider />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 48, marginTop: 72 }}>
          {tx.steps.map((s, i) => (
            <div key={i} style={{ textAlign: "center", padding: "48px 32px", background: t.surface, border: `1px solid ${t.surfaceBorder}40`, position: "relative" }}>
              <div style={{ fontFamily: "Cormorant Garamond", fontSize: 72, fontWeight: 300, color: t.gold, opacity: 0.2, lineHeight: 1, position: "absolute", top: 16, left: "50%", transform: "translateX(-50%)" }}>{s.num}</div>
              <div style={{ position: "relative", zIndex: 1, paddingTop: 48 }}>
                <h3 style={{ fontFamily: "Cormorant Garamond", fontSize: 26, fontWeight: 500, color: t.text, marginBottom: 16 }}>{s.title}</h3>
                <div style={{ width: 30, height: 1, background: t.gold, margin: "0 auto 20px" }} />
                <p style={{ fontFamily: "Jost", fontSize: 14, fontWeight: 300, color: t.textLight, lineHeight: 1.8 }}>{s.desc}</p>
              </div>
              {i < 2 && (
                <div style={{ position: "absolute", right: -25, top: "50%", transform: "translateY(-50%)", width: 8, height: 8, background: t.gold, clipPath: "polygon(0 50%, 100% 0, 100% 100%)", zIndex: 2 }} />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
