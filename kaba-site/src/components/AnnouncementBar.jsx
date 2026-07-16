import { useContext } from "react";
import { LanguageContext, T } from "../i18n";

export default function AnnouncementBar() {
  const { lang } = useContext(LanguageContext);
  const tx = T[lang].announcement;

  return (
    <div className="announcement-bar" style={{
      background: "var(--color-text)",
      color: "var(--color-text-on-dark)",
      minHeight: "44px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "1rem",
      padding: "8px 1rem",
      position: "relative",
      zIndex: 101,
    }}>
      <p className="announcement-text" style={{ fontFamily: "var(--font-sans)", fontSize: "0.8rem", fontWeight: 300 }}>
        {tx.text}
      </p>
      <a
        href="https://wa.me/212619228949"
        target="_blank"
        rel="noopener noreferrer"
        className="btn-pill"
        style={{
          background: "var(--color-accent)",
          border: "1.5px solid var(--color-accent)",
          color: "var(--color-text)",
          padding: "6px 16px",
          fontSize: "0.75rem",
          whiteSpace: "nowrap",
        }}
      >
        {tx.cta}
      </a>

      <style>{`
        @media (max-width: 560px) {
          .announcement-bar { gap: 0.6rem; padding: 8px 0.75rem; }
          .announcement-text { font-size: 0.72rem; }
        }
      `}</style>
    </div>
  );
}
