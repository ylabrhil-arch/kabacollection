import { useContext } from "react";
import { THEME as t } from "../theme";
import { LanguageContext, T } from "../i18n";
import GoldDivider from "./GoldDivider";

export default function Hero() {
  const { lang } = useContext(LanguageContext);
  const tx = T[lang].hero;

  return (
    <section id="hero" style={{
      minHeight: "100vh",
      position: "relative",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      overflow: "hidden",
      background: t.bg,
    }}>
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `url(/uploads/9740f11f-a635-42fb-8d6f-a86f76f89e05.jpg)`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        opacity: 0.18,
      }} />
      <div style={{
        position: "absolute", inset: 0,
        background: `linear-gradient(to bottom, ${t.bg}00 0%, ${t.bg}80 60%, ${t.bg} 100%)`,
      }} />

      <div style={{ position: "relative", zIndex: 2, textAlign: "center", padding: "0 24px", maxWidth: 700 }}>
        <p style={{ fontFamily: "Jost, sans-serif", fontSize: 11, letterSpacing: "0.4em", textTransform: "uppercase", color: t.gold, marginBottom: 24 }}>{tx.tagline}</p>
        <h1 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "clamp(72px, 10vw, 130px)", fontWeight: 300, color: t.text, lineHeight: 0.9, letterSpacing: "-0.01em", marginBottom: 8 }}>KABA</h1>
        <p style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "clamp(22px, 3vw, 36px)", fontWeight: 300, fontStyle: "italic", color: t.gold, letterSpacing: "0.15em", marginBottom: 32 }}>Collection</p>
        <GoldDivider />
        <p style={{ fontFamily: "Jost, sans-serif", fontSize: 15, fontWeight: 300, color: t.textLight, lineHeight: 1.8, maxWidth: 420, margin: "32px auto 48px" }}>
          {tx.subtitle.split("\n").map((line, i) => <span key={i}>{line}{i === 0 && <br />}</span>)}
        </p>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <a href="/order" onClick={e => { e.preventDefault(); document.getElementById("order").scrollIntoView({ behavior: "smooth" }); history.pushState(null, "", "/order"); }} style={{ fontFamily: "Jost, sans-serif", fontSize: 12, letterSpacing: "0.25em", textTransform: "uppercase", color: t.bg, background: t.gold, padding: "16px 40px", textDecoration: "none", transition: "opacity 0.2s", display: "inline-block" }}
            onMouseEnter={e => e.target.style.opacity = "0.85"} onMouseLeave={e => e.target.style.opacity = "1"}>{tx.cta}</a>
          <a href="/about" onClick={e => { e.preventDefault(); document.getElementById("about").scrollIntoView({ behavior: "smooth" }); history.pushState(null, "", "/about"); }} style={{ fontFamily: "Jost, sans-serif", fontSize: 12, letterSpacing: "0.25em", textTransform: "uppercase", color: t.text, border: `1px solid ${t.surfaceBorder}`, padding: "16px 40px", textDecoration: "none", transition: "border-color 0.2s", display: "inline-block" }}
            onMouseEnter={e => e.target.style.borderColor = t.gold} onMouseLeave={e => e.target.style.borderColor = t.surfaceBorder}>{tx.story}</a>
        </div>
      </div>

      <div style={{ position: "absolute", bottom: 40, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, animation: "bounce 2s ease infinite" }}>
        <p style={{ fontFamily: "Jost", fontSize: 10, letterSpacing: "0.3em", textTransform: "uppercase", color: t.textMuted }}>{tx.scroll}</p>
        <div style={{ width: 1, height: 40, background: `linear-gradient(to bottom, ${t.gold}, transparent)` }} />
      </div>
      <style>{`@keyframes bounce { 0%,100%{transform:translateX(-50%) translateY(0)} 50%{transform:translateX(-50%) translateY(8px)} }`}</style>
    </section>
  );
}
