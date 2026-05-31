import { useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import NewArrivals from "./components/NewArrivals";
import Gallery from "./components/Gallery";
import OrderForm from "./components/OrderForm";
import Footer from "./components/Footer";
import Sparkles from "./components/Sparkles";
import WhatsAppButton from "./components/WhatsAppButton";
import { LanguageContext } from "./i18n";
import "./App.css";

export default function App() {
  const [lang, setLang] = useState("en");
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      <div className="smooth-scroll-container">
        {/* Subtle Luxury Scroll Progress */}
        <motion.div
          style={{
            scaleX,
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            height: "2px",
            background: "var(--color-gold)",
            transformOrigin: "0%",
            zIndex: 9999,
          }}
        />
        
        <Sparkles />
        <Nav />
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        >
          <Hero />
          <About />
          <NewArrivals />
          <Gallery />
          <OrderForm />
        </motion.main>
        <Footer />
        <WhatsAppButton />
      </div>
    </LanguageContext.Provider>
  );
}
