import { lazy, Suspense, useState, useEffect, useContext } from "react";
import { motion } from "framer-motion";
import { Analytics } from "@vercel/analytics/react";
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
import { RouterProvider, useRouter } from "./router";
import { CartProvider } from "./cart";
import { useTrackPageView } from "./pageviews";
import "./App.css";

const HOME_SECTIONS = ["about", "new-arrivals", "gallery"];
const ProductPage = lazy(() => import("./components/ProductPage"));
const CartPage = lazy(() => import("./components/CartPage"));
const AdminPage = lazy(() => import("./components/AdminPage"));

function PageFallback() {
  return <div aria-busy="true" style={{ minHeight: "60vh" }} />;
}

function Home() {
  const { path } = useRouter();

  // Deep links like /new-arrivals land on the right section
  useEffect(() => {
    const id = path.slice(1);
    if (HOME_SECTIONS.includes(id)) {
      document.getElementById(id)?.scrollIntoView();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <Hero />
      <TrustBar />
      <NewArrivals />
      <About />
      <Gallery />
    </motion.main>
  );
}

function Routes() {
  const { path } = useRouter();
  const { lang } = useContext(LanguageContext);
  useTrackPageView(path, lang);
  const productMatch = path.match(/^\/product\/([\w-]+)\/?$/);
  const isCart = path === "/cart" || path === "/cart/";
  const isAdmin = path === "/admin" || path === "/admin/";

  // Admin panel renders standalone, without the storefront chrome
  if (isAdmin) {
    return (
      <Suspense fallback={<PageFallback />}>
        <AdminPage />
      </Suspense>
    );
  }

  let page = <Home />;
  if (productMatch) {
    page = (
      <Suspense fallback={<PageFallback />}>
        <ProductPage slug={productMatch[1]} />
      </Suspense>
    );
  } else if (isCart) {
    page = (
      <Suspense fallback={<PageFallback />}>
        <CartPage />
      </Suspense>
    );
  }

  return (
    <div className="smooth-scroll-container">
      <AnnouncementBar />
      <Nav />
      {page}
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState("en");

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      <RouterProvider>
        <CartProvider>
          <Routes />
          <Analytics />
        </CartProvider>
      </RouterProvider>
    </LanguageContext.Provider>
  );
}
