import { useContext } from "react";
import { THEME as t } from "../theme";
import { LanguageContext, T } from "../i18n";
import GoldDivider from "./GoldDivider";

export default function About() {
  const { lang } = useContext(LanguageContext);
  const tx = T[lang].about;

  return (
    <section id="about" style={{ background: t.bgAlt, padding: "120px 48px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
        <div>
          <p style={{ fontFamily: "Jost", fontSize: 11, letterSpacing: "0.4em", textTransform: "uppercase", color: t.gold, marginBottom: 20 }}>{tx.label}</p>
          <h2 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "clamp(36px, 4vw, 56px)", fontWeight: 300, color: t.text, lineHeight: 1.1, marginBottom: 32 }}>
            {tx.heading1}<br /><em style={{ fontStyle: "italic", color: t.gold }}>{tx.heading2}</em>
          </h2>
          <GoldDivider />
          <p style={{ fontFamily: "Jost", fontSize: 15, fontWeight: 300, color: t.textLight, lineHeight: 1.9, marginTop: 28, marginBottom: 20 }}>{tx.p1}</p>
          <p style={{ fontFamily: "Jost", fontSize: 15, fontWeight: 300, color: t.textLight, lineHeight: 1.9, marginBottom: 36 }}>{tx.p2}</p>
          <div style={{ display: "flex", gap: 40 }}>
            {tx.stats.map(([num, label]) => (
              <div key={label}>
                <div style={{ fontFamily: "Cormorant Garamond", fontSize: 28, fontWeight: 500, color: t.gold }}>{num}</div>
                <div style={{ fontFamily: "Jost", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", color: t.textMuted, marginTop: 4 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <img src="/uploads/8f9eb975-b270-4903-9b2d-ae943e5c48bd.jpg" alt="label" style={{ width: "100%", aspectRatio: "1", objectFit: "cover" }} />
          <img src="/uploads/942b21a0-28b6-4d5a-b821-b8951d1fa410.jpg" alt="box" style={{ width: "100%", aspectRatio: "1", objectFit: "cover", marginTop: 32 }} />
          <img src="/uploads/5059e24b-cd7b-4056-9199-975f8ce932b3.jpg" alt="ribbons" style={{ width: "100%", aspectRatio: "1", objectFit: "cover", marginTop: -32 }} />
          <img src="/uploads/22dde35e-b31e-42ae-b76e-afbef295aabf.jpg" alt="tags" style={{ width: "100%", aspectRatio: "1", objectFit: "cover" }} />
        </div>
      </div>
    </section>
  );
}
