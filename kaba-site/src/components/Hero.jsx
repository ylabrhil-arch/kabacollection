import { useContext } from "react";
import { motion } from "framer-motion";
import { LanguageContext, T } from "../i18n";
import RotatingBadge from "./RotatingBadge";

export default function Hero() {
  const { lang } = useContext(LanguageContext);
  const tx = T[lang].hero;

  return (
    <section id="hero" className="hero-full">
      {/* Full-bleed photograph — a portrait crop is served on mobile, a wide one on desktop */}
      <div className="hero-media">
        <picture>
          <source media="(max-width: 780px)" srcSet="/uploads/heromobile.webp" type="image/webp" />
          <img
            className="hero-img"
            src="/uploads/heropc.webp"
            alt={tx.headline}
            fetchPriority="high"
          />
        </picture>
        {/* Softens the wall behind the copy so text stays legible across crops */}
        <div className="hero-scrim" />
      </div>

      <div className="hero-inner">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="pill-tag" style={{ marginBottom: "1.75rem", display: "inline-block" }}>{tx.tagline}</span>

          <h1 className="heading-editorial hero-headline">
            {tx.headline}
          </h1>

          <p className="text-body hero-sub">
            {tx.subtitle}
          </p>

          <a
            href="/new-arrivals"
            onClick={e => {
              e.preventDefault();
              document.getElementById("new-arrivals")?.scrollIntoView({ behavior: "smooth" });
              history.pushState(null, "", "/new-arrivals");
            }}
            className="btn-pill btn-pill-solid"
          >
            {tx.cta}
          </a>
        </motion.div>
      </div>

      <div className="hero-badge">
        <RotatingBadge text={tx.badge} size={132} />
      </div>

      <style>{`
        .hero-full {
          position: relative;
          background: var(--color-bg-alt);
          overflow: hidden;
        }

        .hero-media {
          position: absolute;
          inset: 0;
          z-index: 0;
        }
        .hero-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: 50% 50%;
          display: block;
        }
        .hero-scrim {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to right,
            rgba(255, 255, 255, 0.90) 0%,
            rgba(255, 255, 255, 0.72) 32%,
            rgba(255, 255, 255, 0.18) 55%,
            rgba(255, 255, 255, 0) 70%
          );
        }

        .hero-inner {
          position: relative;
          z-index: 2;
          max-width: 1400px;
          margin: 0 auto;
          padding: 2rem;
          min-height: clamp(560px, 80vh, 780px);
          display: flex;
          align-items: center;
        }
        .hero-copy {
          max-width: 540px;
        }
        .hero-headline {
          font-size: clamp(2.5rem, 4.4vw, 4.25rem);
          margin-bottom: 1.5rem;
        }
        .hero-sub {
          font-size: 1.05rem;
          max-width: 420px;
          margin-bottom: 2.25rem;
        }

        .hero-badge {
          position: absolute;
          right: 2.5rem;
          bottom: 2rem;
          z-index: 3;
        }

        /* Tablet: keep the left negative space for the copy, tighten the scrim */
        @media (max-width: 1100px) {
          .hero-scrim {
            background: linear-gradient(
              to right,
              rgba(255, 255, 255, 0.93) 0%,
              rgba(255, 255, 255, 0.80) 40%,
              rgba(255, 255, 255, 0.25) 65%,
              rgba(255, 255, 255, 0) 82%
            );
          }
          .hero-badge { display: none; }
        }

        /* Mobile: the portrait photo sits on top, copy below it. Overlaying text
           here would land on the models. Image and type are held down so the
           Shop Now button still lands above the fold. */
        @media (max-width: 780px) {
          .hero-media {
            position: relative;
            inset: auto;
            width: 100%;
            aspect-ratio: 4 / 5;
            max-height: 42vh;
          }
          .hero-img { object-position: 50% 28%; }
          .hero-scrim { display: none; }
          .hero-inner {
            min-height: 0;
            padding: 2rem 1.5rem 3rem;
            align-items: flex-start;
          }
          .hero-copy .pill-tag { margin-bottom: 1.25rem !important; }
          .hero-headline {
            font-size: 2.15rem;
            margin-bottom: 1rem;
          }
          .hero-sub {
            font-size: 0.98rem;
            margin-bottom: 1.5rem;
          }
        }
      `}</style>
    </section>
  );
}
