import { useContext } from "react";
import { THEME as t } from "../theme";
import { LanguageContext, T } from "../i18n";
import GoldDivider from "./GoldDivider";

const MOROCCAN_PATTERN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='56'%3E%3Cpath d='M28 0 L56 28 L28 56 L0 28 Z' stroke='rgba(196,154,60,0.07)' stroke-width='0.5' fill='none'/%3E%3Cpath d='M28 10 L46 28 L28 46 L10 28 Z' stroke='rgba(196,154,60,0.05)' stroke-width='0.5' fill='none'/%3E%3C/svg%3E")`;

export default function Hero() {
  const { lang } = useContext(LanguageContext);
  const tx = T[lang].hero;

  return (
    <section id="hero" style={{
      minHeight: "100vh",
      background: t.bgDark,
      position: "relative",
      display: "flex",
      overflow: "hidden",
    }}>
      {/* Moroccan diamond texture */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: MOROCCAN_PATTERN, pointerEvents: "none" }} />

      {/* Left: editorial text */}
      <div style={{
        position: "relative", zIndex: 2,
        width: "52%",
        display: "flex",
        alignItems: "center",
        padding: "140px 72px 100px 72px",
      }}>
        <div style={{ width: "100%" }}>
          <p style={{
            fontFamily: "Jost, sans-serif", fontSize: 10,
            letterSpacing: "0.55em", textTransform: "uppercase",
            color: t.gold, marginBottom: 32,
          }}>{tx.tagline}</p>

          <h1 style={{
            fontFamily: "Cormorant Garamond, serif",
            fontSize: "clamp(88px, 11vw, 148px)",
            fontWeight: 200,
            color: t.textOnDark,
            lineHeight: 0.88,
            letterSpacing: "0.02em",
            marginBottom: 20,
          }}>KABA</h1>

          <p style={{
            fontFamily: "Cormorant Garamond, serif",
            fontSize: "clamp(20px, 2.5vw, 30px)",
            fontWeight: 300,
            fontStyle: "italic",
            color: t.gold,
            letterSpacing: "0.22em",
            marginBottom: 36,
          }}>Collection</p>

          <GoldDivider light />

          <p style={{
            fontFamily: "Jost, sans-serif", fontSize: 14,
            fontWeight: 300, color: t.textMutedOnDark,
            lineHeight: 1.9, maxWidth: 380,
            margin: "32px 0 48px",
          }}>
            {tx.subtitle.split("\n").map((line, i) => <span key={i}>{line}{i === 0 && <br />}</span>)}
          </p>

          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <a href="/order"
              onClick={e => { e.preventDefault(); document.getElementById("order").scrollIntoView({ behavior: "smooth" }); history.pushState(null, "", "/order"); }}
              style={{
                fontFamily: "Jost, sans-serif", fontSize: 11,
                letterSpacing: "0.3em", textTransform: "uppercase",
                color: t.bgDark, background: t.gold,
                padding: "15px 40px", textDecoration: "none",
                transition: "opacity 0.2s", display: "inline-block",
              }}
              onMouseEnter={e => e.target.style.opacity = "0.85"}
              onMouseLeave={e => e.target.style.opacity = "1"}
            >{tx.cta}</a>
            <a href="/about"
              onClick={e => { e.preventDefault(); document.getElementById("about").scrollIntoView({ behavior: "smooth" }); history.pushState(null, "", "/about"); }}
              style={{
                fontFamily: "Jost, sans-serif", fontSize: 11,
                letterSpacing: "0.3em", textTransform: "uppercase",
                color: t.textOnDark, border: "1px solid rgba(240,228,208,0.25)",
                padding: "15px 40px", textDecoration: "none",
                transition: "border-color 0.2s", display: "inline-block",
              }}
              onMouseEnter={e => e.target.style.borderColor = t.gold}
              onMouseLeave={e => e.target.style.borderColor = "rgba(240,228,208,0.25)"}
            >{tx.story}</a>
          </div>
        </div>
      </div>

      {/* Right: full-height photo with diagonal clip */}
      <div style={{
        position: "absolute",
        right: 0, top: 0, bottom: 0,
        width: "52%",
        clipPath: "polygon(12% 0, 100% 0, 100% 100%, 0% 100%)",
      }}>
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: `url(/uploads/9740f11f-a635-42fb-8d6f-a86f76f89e05.jpg)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }} />
        {/* Blend edge */}
        <div style={{
          position: "absolute", inset: 0,
          background: `linear-gradient(to right, ${t.bgDark} 0%, transparent 25%)`,
        }} />
        {/* Subtle dark overlay */}
        <div style={{ position: "absolute", inset: 0, background: "rgba(12,8,6,0.25)" }} />
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: "absolute", bottom: 40, left: 72,
        display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 10,
        animation: "heroScroll 2.4s ease infinite",
      }}>
        <div style={{ width: 1, height: 48, background: `linear-gradient(to bottom, ${t.gold}, transparent)` }} />
        <p style={{
          fontFamily: "Jost", fontSize: 9,
          letterSpacing: "0.4em", textTransform: "uppercase",
          color: t.gold, writingMode: "vertical-rl",
          textOrientation: "mixed", transform: "rotate(180deg)",
        }}>{tx.scroll}</p>
      </div>

      <style>{`
        @keyframes heroScroll {
          0%,100%{transform:translateY(0)} 50%{transform:translateY(8px)}
        }
        @media(max-width:768px){
          #hero { flex-direction: column; }
          #hero > div:first-of-type { width:100% !important; padding: 120px 28px 80px !important; }
          #hero > div[style*="position: absolute"][style*="right: 0"] { display:none; }
        }
      `}</style>
    </section>
  );
}
