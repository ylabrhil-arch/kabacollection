import { useContext } from "react";
import { motion } from "framer-motion";
import { LanguageContext, T } from "../i18n";
import RotatingBadge from "./RotatingBadge";

export default function Hero() {
  const { lang } = useContext(LanguageContext);
  const tx = T[lang].hero;

  return (
    <section id="hero" style={{ background: "var(--color-bg-alt)", overflow: "hidden" }}>
      <div className="hero-grid" style={{
        maxWidth: "1400px",
        margin: "0 auto",
        padding: "3.5rem 2rem 4.5rem",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "2rem",
        alignItems: "center",
        position: "relative",
      }}>
        {/* Text column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="pill-tag" style={{ marginBottom: "1.75rem", display: "inline-block" }}>{tx.tagline}</span>

          <h1 className="heading-editorial" style={{ fontSize: "clamp(2.75rem, 5vw, 4.5rem)", marginBottom: "1.75rem" }}>
            {tx.headline}
          </h1>

          <p className="text-body" style={{ fontSize: "1.05rem", maxWidth: "440px", marginBottom: "2.5rem" }}>
            {tx.subtitle}
          </p>

          <a
            href="/new-arrivals"
            onClick={e => {
              e.preventDefault();
              document.getElementById("new-arrivals")?.scrollIntoView({ behavior: "smooth" });
              history.pushState(null, "", "/new-arrivals");
            }}
            className="btn-pill btn-pill-outline"
          >
            {tx.cta}
          </a>
        </motion.div>

        {/* Image column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          style={{ position: "relative" }}
        >
          {/* Line-art rings decoration */}
          <svg
            viewBox="0 0 200 200"
            width="140"
            height="140"
            style={{ position: "absolute", top: "-40px", right: "-10px", zIndex: 0 }}
          >
            <ellipse cx="100" cy="60" rx="70" ry="26" fill="none" stroke="var(--color-text)" strokeWidth="1" />
            <ellipse cx="100" cy="100" rx="70" ry="26" fill="none" stroke="var(--color-text)" strokeWidth="1" />
            <ellipse cx="100" cy="140" rx="70" ry="26" fill="none" stroke="var(--color-text)" strokeWidth="1" />
          </svg>

          {/* Starburst accent shape */}
          <svg
            viewBox="0 0 100 100"
            width="130"
            height="130"
            style={{ position: "absolute", top: "18%", right: "-8%", zIndex: 1 }}
          >
            <polygon
              points="50,2 61,35 95,32 68,54 79,88 50,68 21,88 32,54 5,32 39,35"
              fill="var(--color-accent)"
            />
          </svg>

          <div className="img-container" style={{ position: "relative", zIndex: 2, aspectRatio: "4 / 5", borderRadius: "16px" }}>
            <img
              src="/uploads/hero-bag@1600.jpg"
              srcSet="/uploads/hero-bag@1600.jpg 1600w, /uploads/hero-bag@2x.jpg 2560w"
              sizes="(max-width: 900px) 90vw, 45vw"
              alt="Kaba Collection"
              fetchPriority="high"
              style={{ objectPosition: "50% 30%" }}
            />
          </div>

          <div style={{ position: "absolute", bottom: "-30px", left: "-30px", zIndex: 3 }}>
            <RotatingBadge text={tx.badge} size={150} />
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            padding-top: 2.5rem !important;
          }
          .hero-grid > div:last-child {
            margin-top: 3rem;
          }
        }
      `}</style>
    </section>
  );
}
