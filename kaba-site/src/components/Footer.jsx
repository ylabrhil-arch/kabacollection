import { useContext } from "react";
import { THEME as t } from "../theme";
import { LanguageContext, T } from "../i18n";
import GoldDivider from "./GoldDivider";

export default function Footer() {
  const { lang } = useContext(LanguageContext);
  const tx = T[lang].footer;

  return (
    <footer style={{ background: t.bgDark, borderTop: `1px solid rgba(196,154,60,0.15)` }}>
      {/* Main footer body */}
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "72px 48px 48px", display: "grid", gridTemplateColumns: "1fr auto 1fr", gap: 48, alignItems: "start" }}>

        {/* Left: brand */}
        <div>
          <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 32, fontWeight: 200, color: t.textOnDark, letterSpacing: "0.15em", lineHeight: 1 }}>KABA</div>
          <div style={{ fontFamily: "Jost, sans-serif", fontSize: 9, fontWeight: 300, color: t.gold, letterSpacing: "0.4em", textTransform: "uppercase", marginTop: 4, marginBottom: 20 }}>Collection</div>
          <p style={{ fontFamily: "Jost", fontSize: 12, fontWeight: 300, color: t.textMutedOnDark, lineHeight: 1.8, maxWidth: 220 }}>
            Bespoke fashion made to order, crafted in Morocco with intention.
          </p>
        </div>

        {/* Center: divider + copyright */}
        <div style={{ textAlign: "center", paddingTop: 8 }}>
          <GoldDivider light />
          <p style={{ fontFamily: "Jost", fontSize: 10, color: t.textMutedOnDark, marginTop: 20, letterSpacing: "0.12em" }}>
            {tx.copy.replace("2024", new Date().getFullYear())}
          </p>
        </div>

        {/* Right: social + contact */}
        <div style={{ textAlign: "right" }}>
          <a href="https://instagram.com/kaba__collection" target="_blank" rel="noopener noreferrer"
            style={{ fontFamily: "Cormorant Garamond", fontStyle: "italic", fontSize: 20, color: t.gold, textDecoration: "none", display: "block", marginBottom: 8, transition: "opacity 0.2s" }}
            onMouseEnter={e => e.target.style.opacity = "0.7"}
            onMouseLeave={e => e.target.style.opacity = "1"}
          >@Kaba__Collection</a>
          <p style={{ fontFamily: "Jost", fontSize: 11, color: t.textMutedOnDark, letterSpacing: "0.1em", marginBottom: 24 }}>www.kabacollection.com</p>
          <a href="https://wa.me/212619228949" target="_blank" rel="noopener noreferrer"
            style={{ fontFamily: "Jost", fontSize: 10, letterSpacing: "0.25em", textTransform: "uppercase", color: t.bgDark, background: t.gold, padding: "10px 22px", textDecoration: "none", transition: "opacity 0.2s", display: "inline-block" }}
            onMouseEnter={e => e.target.style.opacity = "0.85"}
            onMouseLeave={e => e.target.style.opacity = "1"}
          >WhatsApp Us</a>
        </div>
      </div>

      {/* Bottom gold line */}
      <div style={{ height: 2, background: `linear-gradient(to right, transparent, ${t.gold}, transparent)` }} />

      <style>{`
        @media(max-width: 768px) {
          footer > div:first-child {
            grid-template-columns: 1fr !important;
            text-align: center;
            padding: 56px 24px 40px !important;
          }
          footer > div:first-child > div:last-child {
            text-align: center !important;
          }
        }
      `}</style>
    </footer>
  );
}
