import { useContext, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { LanguageContext, T } from "../i18n";
import { useRouter } from "../router";
import { useProducts } from "../products";

export default function NewArrivals() {
  const { lang } = useContext(LanguageContext);
  const { navigate } = useRouter();
  const tx = T[lang].arrivals;
  const { products } = useProducts(lang);
  const [filter, setFilter] = useState("all");
  const [productsVisible, setProductsVisible] = useState(false);

  // Collections present in the data, in product order
  const collections = [...new Set(products.map(p => p.collection).filter(Boolean))];
  const filtered = filter === "all" ? products : products.filter(p => p.collection === filter);

  const whatsappLink = () =>
    `https://wa.me/212619228949?text=${encodeURIComponent("Hi! I'd like to request a custom piece.")}`;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  const productVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (index) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.55,
        delay: index * 0.08,
        ease: [0.16, 1, 0.3, 1],
      },
    }),
  };

  return (
    <section id="new-arrivals" style={{
      background: "var(--color-bg)",
      padding: "110px 0",
      position: "relative",
    }}>
      <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 2rem" }}>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          style={{ textAlign: "center", marginBottom: "4rem" }}
        >
          <motion.div variants={itemVariants} style={{ marginBottom: "1.25rem" }}>
            <span className="pill-tag">{tx.label}</span>
          </motion.div>
          <motion.h2 variants={itemVariants} className="heading-editorial" style={{ fontSize: "clamp(2.25rem, 4vw, 3.75rem)", marginBottom: "1.25rem" }}>{tx.heading}</motion.h2>
          <motion.p variants={itemVariants} className="text-body" style={{ maxWidth: "600px", margin: "0 auto" }}>{tx.sub}</motion.p>

          {collections.length > 1 && (
            <motion.div variants={itemVariants} style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 10, marginTop: "2rem" }}>
              {[["all", tx.filterAll], ...collections.map(c => [c, c])].map(([key, name]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  aria-pressed={filter === key}
                  className="na-filter"
                  style={{
                    cursor: "pointer",
                    fontFamily: "var(--font-sans)", fontSize: "0.85rem", fontWeight: 500,
                    padding: "10px 24px", borderRadius: 999,
                    border: "1.5px solid " + (filter === key ? "var(--color-accent)" : "var(--color-surface-border)"),
                    background: filter === key ? "var(--color-accent)" : "transparent",
                    color: "var(--color-text)",
                    transition: "background 0.2s ease, border-color 0.2s ease",
                  }}
                >
                  {name}
                </button>
              ))}
            </motion.div>
          )}
        </motion.div>

        <motion.div
          onViewportEnter={() => setProductsVisible(true)}
          viewport={{ once: true, margin: "-100px" }}
          className="na-grid"
        >
          {filtered.map((item, index) => (
            <motion.a
              key={item.slug}
              custom={index}
              initial="hidden"
              animate={productsVisible ? "visible" : "hidden"}
              variants={productVariants}
              href={`/product/${item.slug}`}
              onClick={e => { e.preventDefault(); navigate(`/product/${item.slug}`); }}
              className="na-card no-underline"
            >
              <div className="na-img-wrap img-container">
                <img src={item.images[0]} alt={item.name} loading="lazy" decoding="async" />
                {item.images[1] && (
                  <img src={item.images[1]} alt="" aria-hidden="true" className="na-img-hover" loading="lazy" decoding="async" />
                )}
                <span className="na-tag">{item.tag}</span>
              </div>
              <div className="na-meta">
                <div>
                  <h3 className="na-name">{item.name}</h3>
                  <p className="na-price">{item.price}</p>
                </div>
                <span className="na-iconbtn" aria-label={tx.inquire}>
                  <ArrowUpRight size={20} strokeWidth={1.5} />
                </span>
              </div>
            </motion.a>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          style={{ textAlign: "center", marginTop: "4rem" }}
        >
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pill btn-pill-outline no-underline"
          >
            {tx.viewAll}
          </a>
        </motion.div>
      </div>

      <style>{`
        .na-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2rem;
        }
        .na-img-hover {
          position: absolute;
          inset: 0;
          opacity: 0;
          transition: opacity 0.45s ease;
        }
        .na-card:hover .na-img-hover {
          opacity: 1;
        }
        .na-card {
          display: block;
        }
        .na-img-wrap {
          aspect-ratio: 3 / 4;
          background: var(--color-bg-alt);
          border-radius: 14px;
        }
        .na-tag {
          position: absolute;
          top: 1rem; left: 1rem;
          font-family: var(--font-sans);
          font-size: 0.7rem;
          font-weight: 500;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--color-text);
          background: var(--color-accent);
          padding: 6px 14px;
          border-radius: 999px;
          z-index: 10;
        }
        .na-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          padding: 1.25rem 0.25rem 0;
        }
        .na-name {
          font-family: var(--font-sans);
          font-size: 1.05rem;
          font-weight: 500;
          color: var(--color-text);
          margin-bottom: 0.25rem;
        }
        .na-price {
          font-family: var(--font-sans);
          font-size: 0.9rem;
          color: var(--color-text-muted);
        }
        .na-iconbtn {
          flex-shrink: 0;
          width: 48px;
          height: 48px;
          border-radius: 50%;
          border: 1px solid var(--color-text);
          color: var(--color-text);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.25s ease, color 0.25s ease;
        }
        .na-card:hover .na-iconbtn {
          background: var(--color-accent);
          border-color: var(--color-accent);
        }
        @media (max-width: 1200px) {
          .na-grid { grid-template-columns: repeat(2, 1fr); gap: 2rem; }
        }
        @media (max-width: 640px) {
          .na-grid { grid-template-columns: 1fr; gap: 2rem; }
        }
      `}</style>
    </section>
  );
}
