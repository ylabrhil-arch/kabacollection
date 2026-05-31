import { useContext } from "react";
import { motion } from "framer-motion";
import { LanguageContext, T } from "../i18n";

export default function About() {
  const { lang } = useContext(LanguageContext);
  const tx = T[lang].about;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section id="about" style={{
      background: "var(--color-bg-alt)",
      padding: "150px 0",
      overflow: "hidden"
    }}>
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "0 2rem",
        display: "grid",
        gridTemplateColumns: "repeat(12, 1fr)",
        gap: "2rem",
        alignItems: "center"
      }}>
        
        {/* Text Section */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          style={{ gridColumn: "1 / span 5" }}
        >
          <motion.p variants={itemVariants} className="subheading-tracked" style={{ marginBottom: "2rem" }}>
            {tx.label}
          </motion.p>
          
          <motion.h2 variants={itemVariants} className="heading-editorial" style={{ fontSize: "clamp(2.5rem, 4vw, 4rem)", marginBottom: "2rem" }}>
            {tx.heading1}<br />
            <em>{tx.heading2}</em>
          </motion.h2>

          <motion.div variants={itemVariants} style={{ width: "40px", height: "1px", background: "var(--color-gold)", marginBottom: "2.5rem" }} />

          <motion.p variants={itemVariants} className="text-body" style={{ marginBottom: "1.5rem" }}>
            {tx.p1}
          </motion.p>
          
          <motion.p variants={itemVariants} className="text-body" style={{ marginBottom: "3rem" }}>
            {tx.p2}
          </motion.p>

          <motion.div variants={itemVariants} style={{ display: "flex", gap: "3rem" }}>
            {tx.stats.map(([num, label]) => (
              <div key={label}>
                <div style={{ fontFamily: "var(--font-serif)", fontSize: "2rem", color: "var(--color-gold)", lineHeight: 1 }}>{num}</div>
                <div className="subheading-tracked" style={{ fontSize: "0.6rem", marginTop: "0.5rem" }}>{label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Asymmetrical Images */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
          }}
          style={{ gridColumn: "7 / span 6", position: "relative", height: "100%", minHeight: "600px" }}
          className="about-images-container"
        >
          <motion.div variants={itemVariants} className="img-container" style={{ position: "absolute", top: "10%", left: 0, width: "60%", aspectRatio: "3/4", zIndex: 2 }}>
            <img src="/uploads/8f9eb975-b270-4903-9b2d-ae943e5c48bd.jpg" alt="label" />
          </motion.div>
          
          <motion.div variants={itemVariants} className="img-container" style={{ position: "absolute", top: "30%", right: 0, width: "45%", aspectRatio: "1/1", zIndex: 3 }}>
            <img src="/uploads/942b21a0-28b6-4d5a-b821-b8951d1fa410.jpg" alt="box" />
          </motion.div>
          
          <motion.div variants={itemVariants} className="img-container" style={{ position: "absolute", bottom: "5%", left: "15%", width: "50%", aspectRatio: "4/5", zIndex: 1 }}>
            <img src="/uploads/5059e24b-cd7b-4056-9199-975f8ce932b3.jpg" alt="ribbons" />
          </motion.div>
        </motion.div>

      </div>

      <style>{`
        @media (max-width: 960px) {
          #about > div {
            display: flex !important;
            flex-direction: column;
          }
          .about-images-container {
            width: 100%;
            height: 600px;
            margin-top: 4rem;
          }
        }
      `}</style>
    </section>
  );
}
