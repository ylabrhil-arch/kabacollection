import { useContext, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { LanguageContext, T } from "../i18n";

export default function Hero() {
  const { lang } = useContext(LanguageContext);
  const tx = T[lang].hero;
  const ref = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section 
      ref={ref}
      id="hero" 
      style={{
        minHeight: "100vh",
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        backgroundColor: "var(--color-bg)",
      }}
    >
      {/* Background Parallax Image */}
      <motion.div 
        style={{
          position: "absolute",
          top: "-10%",
          left: 0,
          right: 0,
          bottom: "-10%",
          y: yBg,
        }}
      >
        <img
          src="/uploads/hero-bag@1600.jpg"
          srcSet="/uploads/hero-bag@1600.jpg 1600w, /uploads/hero-bag@2x.jpg 2560w"
          sizes="100vw"
          alt="Kaba Collection Hero"
          fetchpriority="high"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "50% 30%",
          }}
        />
        {/* Deep sophisticated gradient overlay for mood */}
        <div style={{
          position: "absolute", 
          inset: 0,
          background: "linear-gradient(180deg, rgba(10,9,8,0.2) 0%, rgba(10,9,8,0.85) 100%)",
        }} />
      </motion.div>

      {/* Main Content */}
      <motion.div 
        style={{
          position: "relative",
          zIndex: 10,
          y: yText,
          opacity,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          padding: "0 2rem",
          marginTop: "10vh",
        }}
      >
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          className="subheading-tracked"
          style={{ marginBottom: "2rem" }}
        >
          {tx.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <img
            src="/uploads/kaba-logo.png"
            srcSet="/uploads/kaba-logo.png 854w, /uploads/kaba-logo@2x.png 2400w"
            sizes="(max-width: 768px) 70vw, 400px"
            alt="Kaba Collection"
            style={{
              width: "clamp(240px, 35vw, 480px)",
              height: "auto",
              filter: "drop-shadow(0 10px 30px rgba(0,0,0,0.5))",
            }}
          />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, width: 0 }}
          animate={{ opacity: 1, width: "60px" }}
          transition={{ duration: 1, delay: 1, ease: "easeInOut" }}
          style={{
            height: "1px",
            background: "var(--color-gold)",
            margin: "3rem auto",
          }}
        />

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2, ease: "easeOut" }}
          className="text-body"
          style={{
            maxWidth: "500px",
            fontSize: "1.1rem",
            color: "var(--color-text)",
            textShadow: "0 2px 10px rgba(0,0,0,0.5)",
          }}
        >
          {tx.subtitle.split("\n").map((line, i) => <span key={i}>{line}{i === 0 && <br />}</span>)}
        </motion.p>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        style={{
          position: "absolute",
          bottom: "3rem",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "1rem",
        }}
      >
        <p className="subheading-tracked" style={{ fontSize: "0.6rem" }}>{tx.scroll}</p>
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          style={{
            width: "1px",
            height: "60px",
            background: "linear-gradient(to bottom, var(--color-gold), transparent)",
          }}
        />
      </motion.div>
    </section>
  );
}
