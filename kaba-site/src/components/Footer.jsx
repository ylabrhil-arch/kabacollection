import { useContext } from "react";
import { Phone, MapPin } from "lucide-react";
import { LanguageContext, T } from "../i18n";

function InstagramIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth" });
  history.pushState(null, "", id === "hero" ? "/" : `/${id}`);
}

export default function Footer() {
  const { lang } = useContext(LanguageContext);
  const tx = T[lang].footer;
  const nav = T[lang].nav;

  const exploreLinks = [
    { label: nav.about, id: "about" },
    { label: nav.newArrivals, id: "new-arrivals" },
    { label: nav.gallery, id: "gallery" },
  ];

  const linkStyle = {
    fontFamily: "var(--font-sans)",
    fontSize: "0.9rem",
    color: "var(--color-text-muted)",
    textDecoration: "none",
    transition: "color 0.2s ease",
    display: "block",
    marginBottom: "14px",
  };

  const colHeadStyle = {
    fontFamily: "var(--font-sans)",
    fontSize: "1rem",
    fontWeight: 500,
    color: "var(--color-text)",
    marginBottom: "20px",
  };

  return (
    <footer style={{ background: "var(--color-bg)", borderTop: "1px solid var(--color-surface-border)" }}>
      <div className="footer-grid" style={{
        maxWidth: "1400px",
        margin: "0 auto",
        padding: "72px 2rem 56px",
        display: "grid",
        gridTemplateColumns: "1.4fr 1fr 1fr",
        gap: "3rem",
        alignItems: "start",
      }}>

        {/* Brand */}
        <div>
          <div style={{ fontFamily: "var(--font-serif)", fontSize: 34, fontWeight: 600, color: "var(--color-text)", letterSpacing: "0.1em", lineHeight: 1 }}>KABA</div>
          <div style={{ fontFamily: "var(--font-sans)", fontSize: 10, fontWeight: 400, color: "var(--color-text-muted)", letterSpacing: "0.4em", textTransform: "uppercase", marginTop: 4, marginBottom: 20 }}>Collection</div>
          <p className="text-body" style={{ fontSize: "0.9rem", maxWidth: 280, marginBottom: 24 }}>
            {tx.blurb}
          </p>
          <div style={{ display: "flex", gap: "12px" }}>
            <a href="https://instagram.com/kaba__collection" target="_blank" rel="noopener noreferrer" aria-label="Instagram"
              className="footer-social">
              <InstagramIcon size={18} />
            </a>
            <a href="https://wa.me/212619228949" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"
              className="footer-social">
              <Phone size={18} strokeWidth={1.5} />
            </a>
          </div>
        </div>

        {/* Explore */}
        <div>
          <div style={colHeadStyle}>{tx.colExplore}</div>
          {exploreLinks.map(l => (
            <a
              key={l.id}
              href={`/${l.id}`}
              onClick={e => { e.preventDefault(); scrollToSection(l.id); }}
              style={linkStyle}
              onMouseEnter={e => e.target.style.color = "var(--color-text)"}
              onMouseLeave={e => e.target.style.color = "var(--color-text-muted)"}
            >{l.label}</a>
          ))}
        </div>

        {/* Get in touch */}
        <div>
          <div style={colHeadStyle}>{tx.colContact}</div>
          <a href="https://wa.me/212619228949" target="_blank" rel="noopener noreferrer" style={{ ...linkStyle, display: "flex", alignItems: "center", gap: 8 }}
            onMouseEnter={e => e.currentTarget.style.color = "var(--color-text)"}
            onMouseLeave={e => e.currentTarget.style.color = "var(--color-text-muted)"}
          >
            <Phone size={15} strokeWidth={1.5} /> +212 619 228 949
          </a>
          <a href="https://instagram.com/kaba__collection" target="_blank" rel="noopener noreferrer" style={{ ...linkStyle, display: "flex", alignItems: "center", gap: 8 }}
            onMouseEnter={e => e.currentTarget.style.color = "var(--color-text)"}
            onMouseLeave={e => e.currentTarget.style.color = "var(--color-text-muted)"}
          >
            <InstagramIcon size={15} /> @Kaba__Collection
          </a>
          <span style={{ ...linkStyle, display: "flex", alignItems: "center", gap: 8, cursor: "default" }}>
            <MapPin size={15} strokeWidth={1.5} /> {tx.location}
          </span>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: "1px solid var(--color-surface-border)" }}>
        <div style={{
          maxWidth: "1400px", margin: "0 auto", padding: "24px 2rem",
          display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem",
        }}>
          <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.8rem", color: "var(--color-text-muted)" }}>
            {tx.copy}
          </p>
          <a
            href="https://instagram.com/kaba__collection"
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontFamily: "var(--font-sans)", fontSize: "0.8rem", color: "var(--color-text-muted)", textDecoration: "none" }}
            onMouseEnter={e => e.target.style.color = "var(--color-text)"}
            onMouseLeave={e => e.target.style.color = "var(--color-text-muted)"}
          >
            @Kaba__Collection
          </a>
        </div>
      </div>

      <style>{`
        .footer-social {
          width: 40px; height: 40px; border-radius: 50%;
          border: 1px solid var(--color-surface-border);
          color: var(--color-text);
          display: flex; align-items: center; justify-content: center;
          transition: background 0.25s ease, border-color 0.25s ease;
        }
        .footer-social:hover {
          background: var(--color-accent);
          border-color: var(--color-accent);
        }
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
            padding: 56px 1.5rem 40px !important;
          }
        }
      `}</style>
    </footer>
  );
}
