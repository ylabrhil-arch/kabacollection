import { useState, useEffect, useContext } from "react";
import { THEME as t } from "../theme";
import { LanguageContext, T } from "../i18n";
import Logo from "./Logo";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const { lang, setLang } = useContext(LanguageContext);
  const tx = T[lang].nav;

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const links = [
    { label: tx.about, href: "#about" },
    { label: tx.gallery, href: "#gallery" },
    { label: tx.howItWorks, href: "#how-it-works" },
    { label: tx.order, href: "#order" },
  ];

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? t.navBg : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? `1px solid ${t.surfaceBorder}40` : "none",
      transition: "all 0.4s ease",
      padding: "0 48px",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      height: 72,
    }}>
      <a href="#hero" style={{ textDecoration: "none" }}><Logo /></a>
      <div style={{ display: "flex", gap: 40, alignItems: "center" }}>
        {links.map(l => (
          <a
            key={l.href}
            href={l.href}
            style={{
              fontFamily: "Jost, sans-serif",
              fontSize: 12,
              fontWeight: 400,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: t.textLight,
              textDecoration: "none",
              transition: "color 0.2s",
            }}
            onMouseEnter={e => e.target.style.color = t.gold}
            onMouseLeave={e => e.target.style.color = t.textLight}
          >{l.label}</a>
        ))}

        {/* Language toggle */}
        <div style={{ display: "flex", gap: 0, border: `1px solid ${t.surfaceBorder}` }}>
          {["en", "fr"].map(code => (
            <button
              key={code}
              onClick={() => setLang(code)}
              style={{
                fontFamily: "Jost, sans-serif",
                fontSize: 11,
                fontWeight: 400,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                padding: "6px 14px",
                cursor: "pointer",
                border: "none",
                background: lang === code ? t.gold : "transparent",
                color: lang === code ? "#fff" : t.textMuted,
                transition: "all 0.2s",
              }}
            >{code}</button>
          ))}
        </div>

        <a
          href="#order"
          style={{
            fontFamily: "Jost, sans-serif",
            fontSize: 11,
            fontWeight: 400,
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: "#fff",
            background: t.gold,
            padding: "10px 24px",
            textDecoration: "none",
            transition: "opacity 0.2s",
          }}
          onMouseEnter={e => e.target.style.opacity = "0.85"}
          onMouseLeave={e => e.target.style.opacity = "1"}
        >{tx.orderNow}</a>
      </div>
    </nav>
  );
}
