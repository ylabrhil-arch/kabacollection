import { useState } from "react";
import { motion } from "framer-motion";
import AnnouncementBar from "./components/AnnouncementBar";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import TrustBar from "./components/TrustBar";
import About from "./components/About";
import NewArrivals from "./components/NewArrivals";
import Gallery from "./components/Gallery";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import { LanguageContext } from "./i18n";
import "./App.css";

export default function App() {
  const [lang, setLang] = useState("en");

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      <div className="smooth-scroll-container">
        <AnnouncementBar />
        <Nav />
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          <Hero />
          <TrustBar />
          <About />
          <NewArrivals />
          <Gallery />
        </motion.main>
        <Footer />
        <WhatsAppButton />
      </div>
    </LanguageContext.Provider>
  );
}
