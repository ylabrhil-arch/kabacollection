import { useState, useContext } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LanguageContext, T } from "../i18n";
import { PHOTOS } from "../data";
import { X } from "lucide-react";

export default function Gallery() {
  const [selected, setSelected] = useState(null);
  const { lang } = useContext(LanguageContext);
  const tx = T[lang].gallery;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section id="gallery" style={{
      background: "var(--color-bg-alt)",
      padding: "150px 0",
    }}>
      <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 2rem" }}>
        
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
          }}
          style={{ textAlign: "center", marginBottom: "5rem" }}
        >
          <p className="subheading-tracked" style={{ marginBottom: "1.5rem" }}>{tx.label}</p>
          <h2 className="heading-editorial" style={{ fontSize: "clamp(2rem, 3.5vw, 4rem)", marginBottom: "1.5rem" }}>{tx.heading}</h2>
          <div style={{ width: "40px", height: "1px", background: "var(--color-gold)", margin: "0 auto" }} />
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="gallery-grid"
        >
          {PHOTOS.map((p, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="gallery-item img-container"
              onClick={() => setSelected(p)}
              style={{ cursor: "pointer" }}
            >
              <img src={p.src} alt={p.alt} />
              <div className="gallery-overlay" />
            </motion.div>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{ 
              position: "fixed", inset: 0, 
              background: "rgba(10,9,8,0.95)", 
              backdropFilter: "blur(8px)",
              zIndex: 200, 
              display: "flex", alignItems: "center", justifyContent: "center", 
              cursor: "zoom-out" 
            }}
            onClick={() => setSelected(null)}
          >
            <motion.img 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              src={selected.src} alt={selected.alt} 
              style={{ maxHeight: "90vh", maxWidth: "90vw", objectFit: "contain", boxShadow: "0 20px 50px rgba(0,0,0,0.5)" }} 
            />
            <button 
              onClick={() => setSelected(null)} 
              style={{ 
                position: "absolute", top: "2rem", right: "2rem", 
                background: "transparent", border: "1px solid var(--color-surface-border)", 
                color: "var(--color-text)", width: "50px", height: "50px", borderRadius: "50%",
                cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                transition: "all 0.3s ease"
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = "var(--color-gold)";
                e.currentTarget.style.color = "var(--color-gold)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = "var(--color-surface-border)";
                e.currentTarget.style.color = "var(--color-text)";
              }}
            >
              <X size={24} strokeWidth={1} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .gallery-grid {
          columns: 3 320px;
          column-gap: 2rem;
        }
        .gallery-item {
          break-inside: avoid;
          margin-bottom: 2rem;
          position: relative;
        }
        .gallery-overlay {
          position: absolute;
          inset: 0;
          background: rgba(10,9,8,0.2);
          opacity: 0;
          transition: opacity 0.5s ease;
          pointer-events: none;
        }
        .gallery-item:hover .gallery-overlay {
          opacity: 1;
        }
        @media (max-width: 768px) {
          .gallery-grid { columns: 2 150px; column-gap: 1rem; }
          .gallery-item { margin-bottom: 1rem; }
        }
      `}</style>
    </section>
  );
}
