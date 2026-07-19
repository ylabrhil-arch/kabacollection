import { useContext } from "react";
import { ArrowRight } from "lucide-react";
import { LanguageContext } from "../i18n";
import { useRouter } from "../router";

const COPY = {
  en: {
    eyebrow: "Page not found",
    title: "This page has slipped away.",
    body: "The piece you’re looking for may have moved, but your next KABA creation is still waiting.",
    home: "Back to home",
    collections: "Explore collections",
    help: "Need help? Chat with us on WhatsApp",
  },
  fr: {
    eyebrow: "Page introuvable",
    title: "Cette page s’est éclipsée.",
    body: "La pièce que vous recherchez a peut-être été déplacée, mais votre prochaine création KABA vous attend.",
    home: "Retour à l’accueil",
    collections: "Découvrir les collections",
    help: "Besoin d’aide ? Écrivez-nous sur WhatsApp",
  },
};

export default function NotFoundPage() {
  const { lang } = useContext(LanguageContext);
  const { navigate } = useRouter();
  const copy = COPY[lang] ?? COPY.en;

  const navigateTo = (event, path) => {
    event.preventDefault();
    navigate(path);
  };

  return (
    <main className="nf-page">
      <picture className="nf-media" aria-hidden="true">
        <source media="(max-width: 780px)" srcSet="/uploads/heromobile.webp" type="image/webp" />
        <img src="/uploads/heropc.webp" alt="" />
      </picture>
      <div className="nf-overlay" />

      <div className="nf-content page-fade-in">
        <p className="nf-eyebrow">KABA Collection · {copy.eyebrow}</p>
        <div className="nf-code" aria-hidden="true">404</div>
        <h1 className="heading-editorial nf-title">{copy.title}</h1>
        <p className="nf-body">{copy.body}</p>

        <div className="nf-actions">
          <a href="/" onClick={(event) => navigateTo(event, "/")} className="nf-button nf-button-primary">
            {copy.home}
            <ArrowRight size={17} strokeWidth={1.5} />
          </a>
          <a href="/new-arrivals" onClick={(event) => navigateTo(event, "/new-arrivals")} className="nf-button nf-button-secondary">
            {copy.collections}
          </a>
        </div>

        <a
          href="https://wa.me/212619228949"
          target="_blank"
          rel="noopener noreferrer"
          className="nf-help"
        >
          {copy.help}
        </a>
      </div>

      <style>{`
        .nf-page {
          position: relative;
          min-height: clamp(620px, calc(100svh - 112px), 860px);
          display: grid;
          place-items: center;
          overflow: hidden;
          isolation: isolate;
          padding: 5rem 2rem;
          background: #17130f;
        }
        .nf-media {
          position: absolute;
          inset: 0;
          z-index: -3;
        }
        .nf-media img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
        }
        .nf-overlay {
          position: absolute;
          inset: 0;
          z-index: -2;
          background:
            linear-gradient(90deg, rgba(19, 15, 12, 0.92) 0%, rgba(19, 15, 12, 0.75) 42%, rgba(19, 15, 12, 0.25) 100%),
            linear-gradient(0deg, rgba(19, 15, 12, 0.35), transparent 55%);
        }
        .nf-content {
          width: min(100%, 1180px);
          margin: 0 auto;
          color: #fff;
        }
        .nf-eyebrow {
          font-family: var(--font-sans);
          font-size: 0.75rem;
          font-weight: 500;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.76);
          margin-bottom: 1.25rem;
        }
        .nf-code {
          font-family: var(--font-display);
          font-size: clamp(6rem, 14vw, 11rem);
          font-weight: 900;
          line-height: 0.78;
          letter-spacing: -0.08em;
          color: var(--color-accent);
          margin: 0 0 2.25rem -0.08em;
        }
        .nf-title {
          max-width: 670px;
          font-size: clamp(2.5rem, 5vw, 4.75rem);
          line-height: 0.98;
          margin-bottom: 1.5rem;
        }
        .nf-body {
          max-width: 590px;
          font-family: var(--font-sans);
          font-size: clamp(1rem, 1.5vw, 1.15rem);
          font-weight: 300;
          line-height: 1.75;
          color: rgba(255, 255, 255, 0.78);
        }
        .nf-actions {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 0.9rem;
          margin-top: 2.5rem;
        }
        .nf-button {
          min-height: 52px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.65rem;
          padding: 0.85rem 1.7rem;
          border: 1px solid rgba(255, 255, 255, 0.72);
          border-radius: 999px;
          font-family: var(--font-sans);
          font-size: 0.86rem;
          font-weight: 500;
          color: #fff;
          text-decoration: none;
          transition: transform 0.25s ease, background 0.25s ease, border-color 0.25s ease;
        }
        .nf-button:hover {
          transform: translateY(-2px);
        }
        .nf-button-primary {
          color: var(--color-text);
          background: var(--color-accent);
          border-color: var(--color-accent);
        }
        .nf-button-primary:hover {
          background: var(--color-accent-light);
          border-color: var(--color-accent-light);
        }
        .nf-button-secondary {
          background: rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(10px);
        }
        .nf-button-secondary:hover {
          background: rgba(255, 255, 255, 0.16);
        }
        .nf-help {
          display: inline-block;
          margin-top: 2rem;
          font-family: var(--font-sans);
          font-size: 0.8rem;
          color: rgba(255, 255, 255, 0.68);
          text-underline-offset: 4px;
        }
        .nf-help:hover {
          color: #fff;
        }
        @media (max-width: 780px) {
          .nf-page {
            min-height: 690px;
            place-items: end center;
            padding: 4rem 1.5rem;
          }
          .nf-media img {
            object-position: 50% 25%;
          }
          .nf-overlay {
            background: linear-gradient(0deg, rgba(19, 15, 12, 0.97) 5%, rgba(19, 15, 12, 0.72) 58%, rgba(19, 15, 12, 0.2) 100%);
          }
          .nf-code {
            font-size: clamp(5.5rem, 28vw, 8rem);
            margin-bottom: 1.75rem;
          }
          .nf-actions {
            align-items: stretch;
            flex-direction: column;
          }
          .nf-button {
            width: 100%;
          }
        }
      `}</style>
    </main>
  );
}
