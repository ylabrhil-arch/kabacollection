import { useContext } from "react";
import { THEME as t } from "../theme";
import { LanguageContext, T } from "../i18n";
import GoldDivider from "./GoldDivider";
import { useScrollReveal } from "../hooks/useScrollReveal";

const MOROCCAN_PATTERN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='56'%3E%3Cpath d='M28 0 L56 28 L28 56 L0 28 Z' stroke='rgba(196,154,60,0.06)' stroke-width='0.5' fill='none'/%3E%3Cpath d='M28 10 L46 28 L28 46 L10 28 Z' stroke='rgba(196,154,60,0.04)' stroke-width='0.5' fill='none'/%3E%3C/svg%3E")`;

export default function HowItWorks() {
  const { lang } = useContext(LanguageContext);
  const tx = T[lang].how;
  const [headRef, headVisible] = useScrollReveal();
  const [gridRef, gridVisible] = useScrollReveal();

  return (
    <section id="how-it-works" className="hiw-section">
      <div style={{ backgroundImage: MOROCCAN_PATTERN, position: "absolute", inset: 0, pointerEvents: "none" }} />

      <div style={{ maxWidth: 1100, margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}>
        <div ref={headRef} className={`reveal from-up${headVisible ? " visible" : ""}`}>
          <p style={{ fontFamily: "Jost", fontSize: 10, letterSpacing: "0.55em", textTransform: "uppercase", color: t.gold, marginBottom: 20 }}>{tx.label}</p>
          <h2 style={{ fontFamily: "Cormorant Garamond", fontSize: "clamp(36px, 4vw, 60px)", fontWeight: 200, color: t.textOnDark, marginBottom: 20 }}>{tx.heading}</h2>
          <GoldDivider light />
        </div>

        <div ref={gridRef} className="hiw-grid">
          {tx.steps.map((s, i) => (
            <div key={i} className={`hiw-card reveal from-up delay-${i + 1}${gridVisible ? " visible" : ""}`}>
              {/* Giant background number */}
              <div style={{
                fontFamily: "Cormorant Garamond", fontSize: 120, fontWeight: 200,
                color: t.gold, opacity: 0.08, lineHeight: 1,
                position: "absolute", top: -10, left: "50%",
                transform: "translateX(-50%)",
                userSelect: "none", pointerEvents: "none",
              }}>{s.num}</div>

              <div style={{ position: "relative", zIndex: 1 }}>
                <div style={{ fontFamily: "Cormorant Garamond", fontSize: 13, fontWeight: 500, color: t.gold, letterSpacing: "0.3em", marginBottom: 24 }}>{s.num}</div>
                <div style={{ width: 1, height: 32, background: `linear-gradient(to bottom, ${t.gold}, transparent)`, margin: "0 auto 24px" }} />
                <h3 style={{ fontFamily: "Cormorant Garamond", fontSize: 28, fontWeight: 400, color: t.textOnDark, marginBottom: 20 }}>{s.title}</h3>
                <p style={{ fontFamily: "Jost", fontSize: 13, fontWeight: 300, color: t.textMutedOnDark, lineHeight: 1.9 }}>{s.desc}</p>
              </div>

              {i < 2 && <div className="hiw-arrow" />}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .hiw-section {
          background: ${t.bgDark};
          padding: 120px 48px;
          position: relative;
          overflow: hidden;
        }
        .hiw-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0;
          margin-top: 80px;
        }
        .hiw-card {
          text-align: center;
          padding: 56px 40px;
          border: 1px solid rgba(196,154,60,0.12);
          position: relative;
          overflow: hidden;
          transition: border-color 0.3s, background 0.3s;
        }
        .hiw-card:hover {
          border-color: rgba(196,154,60,0.3);
          background: rgba(196,154,60,0.03);
        }
        .hiw-arrow {
          position: absolute;
          right: -10px; top: 50%;
          transform: translateY(-50%);
          width: 8px; height: 8px;
          background: ${t.gold};
          clip-path: polygon(0 50%, 100% 0, 100% 100%);
          z-index: 2;
          opacity: 0.6;
        }
        @media (max-width: 768px) {
          .hiw-section { padding: 80px 24px; }
          .hiw-grid { grid-template-columns: 1fr; }
          .hiw-card { padding: 48px 28px; }
          .hiw-arrow { display: none; }
        }
      `}</style>
    </section>
  );
}
