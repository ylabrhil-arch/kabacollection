import { useState, useContext, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { LanguageContext, T } from "../i18n";
import Logo from "./Logo";

const SECTIONS = ["hero", "about", "new-arrivals", "gallery", "order"];

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth" });
  const path = id === "hero" ? "/" : `/${id}`;
  history.pushState(null, "", path);
}

export default function Nav() {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { lang, setLang } = useContext(LanguageContext);
  const tx = T[lang].nav;
  
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();
    if (latest > 100 && latest > previous) {
      setHidden(true);
      setMenuOpen(false);
    } else {
      setHidden(false);
    }
    setScrolled(latest > 50);
  });

  // Close menu on scroll
  useEffect(() => {
    const handler = () => { if (menuOpen) setMenuOpen(false); };
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, [menuOpen]);

  const links = [
    { label: tx.about, id: "about" },
    { label: tx.newArrivals, id: "new-arrivals" },
    { label: tx.gallery, id: "gallery" },
    { label: tx.order, id: "order" },
  ];

  const handleNavClick = (id) => {
    scrollToSection(id);
    setMenuOpen(false);
  };

  const navVariants = {
    visible: { y: 0, opacity: 1 },
    hidden: { y: "-100%", opacity: 0 }
  };

  return (
    <>
      <motion.nav 
        variants={navVariants}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className={scrolled || menuOpen ? "glass" : ""}
        style={{
          position: "fixed",
          top: 0, left: 0, right: 0,
          zIndex: 100,
          padding: "0 2rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "80px",
          transition: "background-color 0.3s ease",
        }}
      >
        <a href="/" onClick={e => { e.preventDefault(); handleNavClick("hero"); }} className="no-underline">
          <Logo />
        </a>

        {/* Desktop links */}
        <div className="nav-desktop" style={{ display: "flex", gap: "3rem", alignItems: "center" }}>
          {links.map(l => (
            <a
              key={l.id}
              href={`/${l.id}`}
              onClick={e => { e.preventDefault(); handleNavClick(l.id); }}
              className="subheading-tracked no-underline"
              style={{
                color: "var(--color-text)",
                transition: "color 0.3s ease",
              }}
              onMouseEnter={e => e.target.style.color = "var(--color-gold)"}
              onMouseLeave={e => e.target.style.color = "var(--color-text)"}
            >
              {l.label}
            </a>
          ))}

          <div style={{ display: "flex", border: `1px solid var(--color-surface-border)` }}>
            {["en", "fr"].map(code => (
              <button key={code} onClick={() => setLang(code)} style={{
                fontFamily: "var(--font-sans)", fontSize: "10px", letterSpacing: "0.15em",
                textTransform: "uppercase", padding: "6px 14px", cursor: "pointer",
                border: "none", background: lang === code ? "var(--color-gold)" : "transparent",
                color: lang === code ? "var(--color-bg)" : "var(--color-text-muted)", transition: "all 0.2s",
              }}>{code}</button>
            ))}
          </div>

          <a href="/order" onClick={e => { e.preventDefault(); handleNavClick("order"); }}
            className="subheading-tracked no-underline"
            style={{
              color: "var(--color-bg)",
              background: "var(--color-gold)",
              padding: "12px 28px",
              transition: "transform 0.2s ease, opacity 0.2s ease",
              display: "inline-block"
            }}
            onMouseEnter={e => e.target.style.opacity = "0.85"}
            onMouseLeave={e => e.target.style.opacity = "1"}
          >
            {tx.orderNow}
          </a>
        </div>

        {/* Mobile toggles */}
        <div className="nav-mobile" style={{ display: "none", alignItems: "center", gap: "1rem" }}>
          <div style={{ display: "flex", border: `1px solid var(--color-surface-border)` }}>
            {["en", "fr"].map(code => (
              <button key={code} onClick={() => setLang(code)} style={{
                fontFamily: "var(--font-sans)", fontSize: "10px", letterSpacing: "0.15em",
                textTransform: "uppercase", padding: "5px 12px", cursor: "pointer",
                border: "none", background: lang === code ? "var(--color-gold)" : "transparent",
                color: lang === code ? "var(--color-bg)" : "var(--color-text-muted)", transition: "all 0.2s",
              }}>{code}</button>
            ))}
          </div>

          <button
            onClick={() => setMenuOpen(o => !o)}
            style={{ background: "none", border: "none", cursor: "pointer", padding: "4px", display: "flex", flexDirection: "column", gap: "5px" }}
            aria-label="Toggle menu"
          >
            <span style={{ display: "block", width: "24px", height: "1px", background: "var(--color-text)", transition: "all 0.3s", transform: menuOpen ? "translateY(6px) rotate(45deg)" : "none" }} />
            <span style={{ display: "block", width: "24px", height: "1px", background: "var(--color-text)", transition: "all 0.3s", opacity: menuOpen ? 0 : 1 }} />
            <span style={{ display: "block", width: "24px", height: "1px", background: "var(--color-text)", transition: "all 0.3s", transform: menuOpen ? "translateY(-6px) rotate(-45deg)" : "none" }} />
          </button>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <div className="nav-mobile" style={{
        display: "none",
        position: "fixed", top: "80px", left: 0, right: 0, zIndex: 99,
        background: "var(--color-bg)",
        borderBottom: `1px solid var(--color-surface-border)`,
        flexDirection: "column", alignItems: "center",
        overflow: "hidden",
        maxHeight: menuOpen ? "400px" : "0",
        transition: "max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
      }}>
        {links.map(l => (
          <a key={l.id} href={`/${l.id}`}
            onClick={e => { e.preventDefault(); handleNavClick(l.id); }}
            className="subheading-tracked no-underline"
            style={{
              padding: "20px 0", width: "100%", textAlign: "center",
              borderBottom: `1px solid var(--color-surface-border)`,
              color: "var(--color-text)"
            }}
          >{l.label}</a>
        ))}
        <a href="/order" onClick={e => { e.preventDefault(); handleNavClick("order"); }}
          className="subheading-tracked no-underline"
          style={{
             color: "var(--color-bg)", background: "var(--color-gold)",
             padding: "16px 40px", margin: "24px 0"
          }}
        >{tx.orderNow}</a>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .nav-desktop { display: none !important; }
          .nav-mobile  { display: flex !important; }
        }
      `}</style>
    </>
  );
}
