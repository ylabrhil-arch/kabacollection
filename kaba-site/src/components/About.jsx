import { useContext } from "react";
import { LanguageContext, T } from "../i18n";

export default function About() {
  const { lang } = useContext(LanguageContext);
  const tx = T[lang].about;

  return (
    <section id="about" style={{
      background: "var(--color-bg)",
      padding: "110px 0",
      overflow: "hidden"
    }}>
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "0 2rem",
        display: "grid",
        gridTemplateColumns: "repeat(12, 1fr)",
        gap: "2rem",
        alignItems: "center"
      }}>
        
        {/* Text Section */}
        <div className="section-reveal" style={{ gridColumn: "1 / span 5" }}>
          <div style={{ marginBottom: "1.75rem" }}>
            <span className="pill-tag">{tx.label}</span>
          </div>

          <h2 className="heading-editorial" style={{ fontSize: "clamp(2.25rem, 3.5vw, 3.5rem)", marginBottom: "2rem" }}>
            {tx.heading1}<br />
            {tx.heading2}
          </h2>

          <p className="text-body" style={{ marginBottom: "1.5rem" }}>
            {tx.p1}
          </p>
          
          <p className="text-body" style={{ marginBottom: "3rem" }}>
            {tx.p2}
          </p>

          <div style={{ display: "flex", gap: "3rem" }}>
            {tx.stats.map(([num, label]) => (
              <div key={label}>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.75rem", color: "var(--color-text)", lineHeight: 1 }}>{num}</div>
                <div style={{ fontFamily: "var(--font-sans)", fontSize: "0.75rem", color: "var(--color-text-muted)", marginTop: "0.5rem" }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Asymmetrical Images */}
        <div
          style={{ gridColumn: "7 / span 6", position: "relative", height: "100%", minHeight: "600px" }}
          className="about-images-container section-reveal"
        >
          <div className="img-container" style={{ position: "absolute", top: "10%", left: 0, width: "60%", aspectRatio: "3/4", zIndex: 2, borderRadius: "14px" }}>
            <img src="/uploads/8f9eb975-b270-4903-9b2d-ae943e5c48bd.webp" alt="KABA Collection label stitched onto satin fabric" loading="lazy" decoding="async" />
          </div>
          
          <div className="img-container" style={{ position: "absolute", top: "30%", right: 0, width: "45%", aspectRatio: "1/1", zIndex: 3, borderRadius: "14px" }}>
            <img src="/uploads/942b21a0-28b6-4d5a-b821-b8951d1fa410.webp" alt="KABA Collection presentation box" loading="lazy" decoding="async" />
          </div>
          
          <div className="img-container" style={{ position: "absolute", bottom: "5%", left: "15%", width: "50%", aspectRatio: "4/5", zIndex: 1, borderRadius: "14px" }}>
            <img src="/uploads/5059e24b-cd7b-4056-9199-975f8ce932b3.webp" alt="KABA Collection ribbon and packaging details" loading="lazy" decoding="async" />
          </div>
        </div>

      </div>

      <style>{`
        @media (max-width: 960px) {
          #about > div {
            display: flex !important;
            flex-direction: column;
          }
          .about-images-container {
            width: 100%;
            height: 600px;
            margin-top: 4rem;
          }
        }
      `}</style>
    </section>
  );
}
