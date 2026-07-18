import { useState, useContext, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { LanguageContext, T } from "../i18n";
import { useGoToSection, useRouter } from "../router";
import { useCart } from "../cart";
import Logo from "./Logo";

function CartLink({ count, navigate }) {
  return (
    <a
      href="/cart"
      onClick={e => { e.preventDefault(); navigate("/cart"); }}
      aria-label="Cart"
      className="no-underline"
      style={{ position: "relative", display: "flex", alignItems: "center", color: "var(--color-text)" }}
    >
      <ShoppingBag size={22} strokeWidth={1.5} />
      {count > 0 && (
        <span style={{
          position: "absolute", top: -6, right: -8,
          minWidth: 16, height: 16, padding: "0 4px", borderRadius: "999px",
          background: "var(--color-accent)", color: "var(--color-text)",
          fontFamily: "var(--font-sans)", fontSize: "10px", fontWeight: 600,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          {count}
        </span>
      )}
    </a>
  );
}

export default function Nav() {
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { lang, setLang } = useContext(LanguageContext);
  const goToSection = useGoToSection();
  const { navigate } = useRouter();
  const { count } = useCart();
  const tx = T[lang].nav;
  const lastScrollY = useRef(window.scrollY);

  // Batch scroll state updates into animation frames and avoid layout measurements.
  useEffect(() => {
    let frameId = null;
    const handler = () => {
      if (frameId !== null) return;
      frameId = requestAnimationFrame(() => {
        const latest = window.scrollY;
        setHidden(latest > 100 && latest > lastScrollY.current);
        setMenuOpen(false);
        lastScrollY.current = latest;
        frameId = null;
      });
    };
    window.addEventListener("scroll", handler, { passive: true });
    return () => {
      window.removeEventListener("scroll", handler);
      if (frameId !== null) cancelAnimationFrame(frameId);
    };
  }, []);

  const links = [
    { label: tx.about, id: "about" },
    { label: tx.newArrivals, id: "new-arrivals" },
    { label: tx.gallery, id: "gallery" },
  ];

  const handleNavClick = (id) => {
    goToSection(id);
    setMenuOpen(false);
  };

  const navVariants = {
    visible: { y: 0, opacity: 1 },
    hidden: { y: "-100%", opacity: 0 }
  };

  return (
    <div style={{ position: "sticky", top: 0, zIndex: 100 }}>
      <motion.nav
        variants={navVariants}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className="glass"
        style={{
          padding: "0 2rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "80px",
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
              className="no-underline"
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "0.9rem",
                color: "var(--color-text)",
                transition: "color 0.3s ease",
              }}
              onMouseEnter={e => e.target.style.color = "var(--color-text-muted)"}
              onMouseLeave={e => e.target.style.color = "var(--color-text)"}
            >
              {l.label}
            </a>
          ))}

          <div style={{ display: "flex", border: `1px solid var(--color-surface-border)`, borderRadius: "999px", overflow: "hidden" }}>
            {["en", "fr"].map(code => (
              <button key={code} onClick={() => setLang(code)} style={{
                fontFamily: "var(--font-sans)", fontSize: "10px", letterSpacing: "0.1em",
                textTransform: "uppercase", padding: "6px 14px", cursor: "pointer",
                border: "none", background: lang === code ? "var(--color-accent)" : "transparent",
                color: "var(--color-text)", transition: "all 0.2s",
              }}>{code}</button>
            ))}
          </div>

          <a
            href="https://wa.me/212619228949"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pill btn-pill-solid"
            style={{ padding: "10px 24px", fontSize: "0.85rem" }}
          >
            WhatsApp
          </a>

          <CartLink count={count} navigate={navigate} />
        </div>

        {/* Mobile toggles */}
        <div className="nav-mobile" style={{ display: "none", alignItems: "center", gap: "1rem" }}>
          <CartLink count={count} navigate={navigate} />

          <div style={{ display: "flex", border: `1px solid var(--color-surface-border)`, borderRadius: "999px", overflow: "hidden" }}>
            {["en", "fr"].map(code => (
              <button key={code} onClick={() => setLang(code)} style={{
                fontFamily: "var(--font-sans)", fontSize: "10px", letterSpacing: "0.1em",
                textTransform: "uppercase", padding: "5px 12px", cursor: "pointer",
                border: "none", background: lang === code ? "var(--color-accent)" : "transparent",
                color: "var(--color-text)", transition: "all 0.2s",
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
        position: "absolute", top: "80px", left: 0, right: 0,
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
            className="no-underline"
            style={{
              padding: "20px 0", width: "100%", textAlign: "center",
              borderBottom: `1px solid var(--color-surface-border)`,
              fontFamily: "var(--font-sans)", fontSize: "0.9rem",
              color: "var(--color-text)"
            }}
          >{l.label}</a>
        ))}
        <a
          href="https://wa.me/212619228949"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-pill btn-pill-solid"
          style={{ margin: "24px 0" }}
        >
          WhatsApp
        </a>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .nav-desktop { display: none !important; }
          .nav-mobile  { display: flex !important; }
        }
      `}</style>
    </div>
  );
}
