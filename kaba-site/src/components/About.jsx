import { useContext } from "react";
import { THEME as t } from "../theme";
import { LanguageContext, T } from "../i18n";
import GoldDivider from "./GoldDivider";
import { useScrollReveal } from "../hooks/useScrollReveal";

export default function About() {
  const { lang } = useContext(LanguageContext);
  const tx = T[lang].about;
  const [leftRef, leftVisible] = useScrollReveal();
  const [rightRef, rightVisible] = useScrollReveal();

  return (
    <section id="about" className="about-section">
      <div className="about-inner">
        <div ref={leftRef} className={`about-text reveal from-left${leftVisible ? " visible" : ""}`}>
          <p style={{ fontFamily: "Jost", fontSize: 10, letterSpacing: "0.55em", textTransform: "uppercase", color: t.gold, marginBottom: 20 }}>{tx.label}</p>
          <h2 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "clamp(38px, 4vw, 62px)", fontWeight: 200, color: t.text, lineHeight: 1.05, marginBottom: 32 }}>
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

        <div ref={rightRef} className={`about-images reveal from-right${rightVisible ? " visible" : ""}`}>
          <img src="/uploads/8f9eb975-b270-4903-9b2d-ae943e5c48bd.jpg" alt="label" style={{ width: "100%", aspectRatio: "1", objectFit: "cover" }} />
          <img src="/uploads/942b21a0-28b6-4d5a-b821-b8951d1fa410.jpg" alt="box" style={{ width: "100%", aspectRatio: "1", objectFit: "cover", marginTop: 32 }} />
          <img src="/uploads/5059e24b-cd7b-4056-9199-975f8ce932b3.jpg" alt="ribbons" style={{ width: "100%", aspectRatio: "1", objectFit: "cover", marginTop: -32 }} />
          <img src="/uploads/22dde35e-b31e-42ae-b76e-afbef295aabf.jpg" alt="tags" style={{ width: "100%", aspectRatio: "1", objectFit: "cover" }} />
        </div>
      </div>

      <style>{`
        .about-section {
          background: ${t.bgAlt};
          padding: 120px 48px;
        }
        .about-inner {
          max-width: 1100px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
        }
        .about-images {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }
        @media (max-width: 768px) {
          .about-section { padding: 80px 24px; }
          .about-inner {
            grid-template-columns: 1fr;
            gap: 48px;
          }
          .about-images {
            grid-template-columns: 1fr 1fr;
            gap: 12px;
          }
          .about-images img {
            margin-top: 0 !important;
          }
        }
      `}</style>
    </section>
  );
}
