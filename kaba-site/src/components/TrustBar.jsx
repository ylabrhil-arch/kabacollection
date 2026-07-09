import { useContext } from "react";
import { Sparkles, Ruler, MessageCircle, ShieldCheck } from "lucide-react";
import { LanguageContext, T } from "../i18n";

const ICONS = [Sparkles, Ruler, MessageCircle, ShieldCheck];

export default function TrustBar() {
  const { lang } = useContext(LanguageContext);
  const tx = T[lang].trust;

  return (
    <section style={{ background: "var(--color-bg)", padding: "56px 0" }}>
      <div className="trust-grid" style={{
        maxWidth: "1400px",
        margin: "0 auto",
        padding: "0 2rem",
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: "2rem",
      }}>
        {tx.items.map((item, i) => {
          const Icon = ICONS[i];
          return (
            <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "0.9rem" }}>
              <Icon size={28} strokeWidth={1.25} color="var(--color-text)" style={{ flexShrink: 0, marginTop: "2px" }} />
              <div>
                <div style={{ fontFamily: "var(--font-sans)", fontSize: "0.95rem", fontWeight: 500, color: "var(--color-text)" }}>{item.title}</div>
                <div style={{ fontFamily: "var(--font-sans)", fontSize: "0.8rem", color: "var(--color-text-muted)", marginTop: "2px" }}>{item.sub}</div>
              </div>
            </div>
          );
        })}
      </div>

      <style>{`
        @media (max-width: 900px) {
          .trust-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 1.5rem !important; }
        }
        @media (max-width: 480px) {
          .trust-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
