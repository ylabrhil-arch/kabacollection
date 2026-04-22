import { useState, useEffect, useContext, useRef } from "react";
import { THEME as t } from "../theme";
import { LanguageContext, T } from "../i18n";
import Logo from "./Logo";

const SECTIONS = ["hero", "about", "gallery", "how-it-works", "order"];

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth" });
  const path = id === "hero" ? "/" : `/${id}`;
  history.pushState(null, "", path);
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [atTop, setAtTop] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const { lang, setLang } = useContext(LanguageContext);
  const tx = T[lang].nav;
  const observerRef = useRef(null);

  useEffect(() => {
    const handler = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      setAtTop(y < window.innerHeight - 80);
    };
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Close menu on scroll
  useEffect(() => {
    const handler = () => { if (menuOpen) setMenuOpen(false); };
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, [menuOpen]);

  // Keep URL in sync as user scrolls
  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            const path = id === "hero" ? "/" : `/${id}`;
            history.replaceState(null, "", path);
          }
        });
      },
      { threshold: 0.5 }
    );
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observerRef.current.observe(el);
    });
    return () => observerRef.current?.disconnect();
  }, []);

  const links = [
    { label: tx.about, id: "about" },
    { label: tx.gallery, id: "gallery" },
    { label: tx.howItWorks, id: "how-it-works" },
    { label: tx.order, id: "order" },
  ];

  const handleNavClick = (id) => {
    scrollToSection(id);
    setMenuOpen(false);
  };

  const onDark = !scrolled && !menuOpen;

  const linkStyle = {
    fontFamily: "Jost, sans-serif",
    fontSize: 11,
    fontWeight: 400,
    letterSpacing: "0.22em",
    textTransform: "uppercase",
    color: onDark ? "rgba(240,228,208,0.75)" : t.textLight,
    textDecoration: "none",
    transition: "color 0.3s",
  };

  return (
    <>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled || menuOpen ? t.navBg : "transparent",
        backdropFilter: scrolled || menuOpen ? "blur(16px)" : "none",
        borderBottom: scrolled || menuOpen ? `1px solid ${t.surfaceBorder}60` : "none",
        transition: "all 0.4s ease",
        padding: "0 24px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        height: 72,
      }}>
        <a href="/" onClick={e => { e.preventDefault(); handleNavClick("hero"); }} style={{ textDecoration: "none" }}>
          <Logo />
        </a>

        {/* Desktop links */}
        <div className="nav-desktop" style={{ display: "flex", gap: 40, alignItems: "center" }}>
          {links.map(l => (
            <a
              key={l.id}
              href={`/${l.id}`}
              onClick={e => { e.preventDefault(); handleNavClick(l.id); }}
              style={linkStyle}
              onMouseEnter={e => e.target.style.color = t.gold}
              onMouseLeave={e => e.target.style.color = onDark ? "rgba(240,228,208,0.75)" : t.textLight}
            >{l.label}</a>
          ))}

          <div style={{ display: "flex", border: `1px solid ${t.surfaceBorder}` }}>
            {["en", "fr"].map(code => (
              <button key={code} onClick={() => setLang(code)} style={{
                fontFamily: "Jost, sans-serif", fontSize: 11, letterSpacing: "0.15em",
                textTransform: "uppercase", padding: "6px 14px", cursor: "pointer",
                border: "none", background: lang === code ? t.gold : "transparent",
                color: lang === code ? "#fff" : t.textMuted, transition: "all 0.2s",
              }}>{code}</button>
            ))}
          </div>

          <a href="/order" onClick={e => { e.preventDefault(); handleNavClick("order"); }}
            style={{ fontFamily: "Jost, sans-serif", fontSize: 11, letterSpacing: "0.25em",
              textTransform: "uppercase", color: "#fff", background: t.gold,
              padding: "10px 24px", textDecoration: "none", transition: "opacity 0.2s" }}
            onMouseEnter={e => e.target.style.opacity = "0.85"}
            onMouseLeave={e => e.target.style.opacity = "1"}
          >{tx.orderNow}</a>
        </div>

        {/* Mobile: lang toggle + hamburger */}
        <div className="nav-mobile" style={{ display: "none", alignItems: "center", gap: 16 }}>
          <div style={{ display: "flex", border: `1px solid ${t.surfaceBorder}` }}>
            {["en", "fr"].map(code => (
              <button key={code} onClick={() => setLang(code)} style={{
                fontFamily: "Jost, sans-serif", fontSize: 11, letterSpacing: "0.15em",
                textTransform: "uppercase", padding: "5px 12px", cursor: "pointer",
                border: "none", background: lang === code ? t.gold : "transparent",
                color: lang === code ? "#fff" : t.textMuted, transition: "all 0.2s",
              }}>{code}</button>
            ))}
          </div>

          <button
            onClick={() => setMenuOpen(o => !o)}
            style={{ background: "none", border: "none", cursor: "pointer", padding: 4, display: "flex", flexDirection: "column", gap: 5 }}
            aria-label="Toggle menu"
          >
            <span style={{ display: "block", width: 24, height: 1, background: t.textLight, transition: "all 0.3s", transform: menuOpen ? "translateY(6px) rotate(45deg)" : "none" }} />
            <span style={{ display: "block", width: 24, height: 1, background: t.textLight, transition: "all 0.3s", opacity: menuOpen ? 0 : 1 }} />
            <span style={{ display: "block", width: 24, height: 1, background: t.textLight, transition: "all 0.3s", transform: menuOpen ? "translateY(-6px) rotate(-45deg)" : "none" }} />
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div className="nav-mobile" style={{
        display: "none",
        position: "fixed", top: 72, left: 0, right: 0, zIndex: 99,
        background: t.navBg, backdropFilter: "blur(12px)",
        borderBottom: `1px solid ${t.surfaceBorder}40`,
        flexDirection: "column", alignItems: "center", gap: 0,
        overflow: "hidden",
        maxHeight: menuOpen ? 400 : 0,
        transition: "max-height 0.4s ease",
      }}>
        {links.map(l => (
          <a key={l.id} href={`/${l.id}`}
            onClick={e => { e.preventDefault(); handleNavClick(l.id); }}
            style={{ ...linkStyle, padding: "18px 0", width: "100%", textAlign: "center",
              borderBottom: `1px solid ${t.surfaceBorder}20` }}
            onMouseEnter={e => e.target.style.color = t.gold}
            onMouseLeave={e => e.target.style.color = t.textLight}
          >{l.label}</a>
        ))}
        <a href="/order" onClick={e => { e.preventDefault(); handleNavClick("order"); }}
          style={{ fontFamily: "Jost, sans-serif", fontSize: 12, letterSpacing: "0.25em",
            textTransform: "uppercase", color: "#fff", background: t.gold,
            padding: "16px 40px", textDecoration: "none", margin: "24px 0" }}
        >{tx.orderNow}</a>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-mobile  { display: flex !important; }
        }
      `}</style>
    </>
  );
}
