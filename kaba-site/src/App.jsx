import { useState } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import HowItWorks from "./components/HowItWorks";
import Gallery from "./components/Gallery";
import OrderForm from "./components/OrderForm";
import Footer from "./components/Footer";
import Sparkles from "./components/Sparkles";
import WhatsAppButton from "./components/WhatsAppButton";
import { THEME as t } from "./theme";
import { LanguageContext } from "./i18n";

export default function App() {
  const [lang, setLang] = useState("en");

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      <div style={{ background: t.bg, minHeight: "100vh" }}>
        <Sparkles />
        <Nav />
        <Hero />
        <About />
        <HowItWorks />
        <Gallery />
        <OrderForm />
        <Footer />
        <WhatsAppButton />
      </div>
    </LanguageContext.Provider>
  );
}
