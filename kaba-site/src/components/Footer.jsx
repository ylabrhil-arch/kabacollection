import { useContext } from "react";
import { THEME as t } from "../theme";
import { LanguageContext, T } from "../i18n";
import GoldDivider from "./GoldDivider";

export default function Footer() {
  const { lang } = useContext(LanguageContext);
  const tx = T[lang].footer;

  return (
    <footer style={{ background: t.bgDark, borderTop: "1px solid #ffffff10", padding: "48px 48px 32px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 24 }}>
        <div style={{ lineHeight: 1, userSelect: "none" }}>
          <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 28, fontWeight: 600, color: "#C9A84C", letterSpacing: "0.12em", lineHeight: 1 }}>KABA</div>
          <div style={{ fontFamily: "Jost, sans-serif", fontSize: 9, fontWeight: 300, color: "#8C7060", letterSpacing: "0.35em", textTransform: "uppercase", marginTop: 1 }}>Collection</div>
        </div>
        <div style={{ textAlign: "center" }}>
          <GoldDivider />
          <p style={{ fontFamily: "Jost", fontSize: 11, color: "#8C7060", marginTop: 12, letterSpacing: "0.1em" }}>{tx.copy}</p>
        </div>
        <div style={{ textAlign: "right" }}>
          <a href="https://instagram.com/kaba__collection" style={{ fontFamily: "Cormorant Garamond", fontStyle: "italic", fontSize: 18, color: "#C9A84C", textDecoration: "none" }}>@Kaba__Collection</a>
          <p style={{ fontFamily: "Jost", fontSize: 11, color: "#8C7060", marginTop: 4, letterSpacing: "0.1em" }}>www.kabacollection.com</p>
        </div>
      </div>
    </footer>
  );
}
