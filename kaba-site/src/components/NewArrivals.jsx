import { useContext } from "react";
import { motion } from "framer-motion";
import { LanguageContext, T } from "../i18n";

export default function NewArrivals() {
  const { lang } = useContext(LanguageContext);
  const tx = T[lang].arrivals;

  const goToOrder = () => {
    document.getElementById("order")?.scrollIntoView({ behavior: "smooth" });
    history.pushState(null, "", "/order");
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section id="new-arrivals" style={{
      background: "var(--color-bg)",
      padding: "150px 0",
      position: "relative",
    }}>
      <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 2rem" }}>
        
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          style={{ textAlign: "center", marginBottom: "5rem" }}
        >
          <motion.p variants={itemVariants} className="subheading-tracked" style={{ marginBottom: "1.5rem" }}>{tx.label}</motion.p>
          <motion.h2 variants={itemVariants} className="heading-editorial" style={{ fontSize: "clamp(2.5rem, 4vw, 4.5rem)", marginBottom: "1.5rem" }}>{tx.heading}</motion.h2>
          <motion.div variants={itemVariants} style={{ width: "40px", height: "1px", background: "var(--color-gold)", margin: "0 auto 2rem" }} />
          <motion.p variants={itemVariants} className="text-body" style={{ maxWidth: "600px", margin: "0 auto" }}>{tx.sub}</motion.p>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="na-grid"
        >
          {tx.items.map((item, i) => (
            <motion.a
              key={i}
              variants={itemVariants}
              href="/order"
              onClick={e => { e.preventDefault(); goToOrder(); }}
              className="na-card no-underline"
            >
              <div className="na-img-wrap img-container">
                <img src={item.src} alt={item.name} />
                <span className="na-tag">{item.tag}</span>
              </div>
              <div className="na-meta">
                <h3 className="na-name">{item.name}</h3>
                <p className="na-desc">{item.desc}</p>
                <div className="na-foot">
                  <span className="na-price">{item.price}</span>
                  <span className="na-cta">{tx.inquire}</span>
                </div>
              </div>
            </motion.a>
          ))}
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          style={{ textAlign: "center", marginTop: "5rem" }}
        >
          <a
            href="/order"
            onClick={e => { e.preventDefault(); goToOrder(); }}
            className="subheading-tracked no-underline na-allbtn"
          >
            {tx.viewAll}
          </a>
        </motion.div>
      </div>

      <style>{`
        .na-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 3rem;
        }
        .na-card {
          display: block;
          background: var(--color-surface);
          border: 1px solid transparent;
          transition: border-color 0.4s ease;
        }
        .na-card:hover {
          border-color: var(--color-surface-border);
        }
        .na-img-wrap {
          aspect-ratio: 3 / 4;
          background: var(--color-bg-alt);
        }
        .na-tag {
          position: absolute;
          top: 1rem; left: 1rem;
          font-family: var(--font-sans);
          font-size: 0.6rem;
          letter-spacing: 0.35em;
          text-transform: uppercase;
          color: var(--color-bg);
          background: var(--color-gold);
          padding: 6px 12px;
          z-index: 10;
        }
        .na-meta {
          padding: 2rem;
        }
        .na-name {
          font-family: var(--font-serif);
          font-size: 1.75rem;
          font-weight: 300;
          color: var(--color-text);
          margin-bottom: 0.5rem;
        }
        .na-desc {
          font-family: var(--font-sans);
          font-size: 0.85rem;
          color: var(--color-text-muted);
          line-height: 1.7;
          margin-bottom: 2rem;
          min-height: 3rem;
        }
        .na-foot {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 1rem;
          border-top: 1px solid var(--color-surface-border);
        }
        .na-price {
          font-family: var(--font-serif);
          font-size: 1.25rem;
          color: var(--color-gold);
        }
        .na-cta {
          font-family: var(--font-sans);
          font-size: 0.65rem;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: var(--color-text-muted);
          transition: color 0.3s, transform 0.3s;
        }
        .na-card:hover .na-cta {
          color: var(--color-gold);
          transform: translateX(5px);
        }
        .na-allbtn {
          display: inline-block;
          border: 1px solid var(--color-gold);
          padding: 16px 44px;
          transition: background 0.3s, color 0.3s;
        }
        .na-allbtn:hover {
          background: var(--color-gold);
          color: var(--color-bg);
        }
        @media (max-width: 1024px) {
          .na-grid { grid-template-columns: repeat(2, 1fr); gap: 2rem; }
        }
        @media (max-width: 768px) {
          .na-grid { grid-template-columns: 1fr; gap: 2rem; }
          .na-meta { padding: 1.5rem; }
        }
      `}</style>
    </section>
  );
}
