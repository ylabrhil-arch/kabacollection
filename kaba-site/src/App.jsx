import { lazy, Suspense, useState, useEffect, useContext } from "react";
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
import NotFoundPage from "./components/NotFoundPage";
import { LanguageContext } from "./i18n";
import { RouterProvider, useRouter } from "./router";
import { CartProvider } from "./cart";
import { useTrackPageView } from "./pageviews";
import Seo from "./seo";
import { HOME_PATHS, normalizePath } from "../seo.config";
import "./App.css";

const LANG_KEY = "kaba-lang";

function loadLang() {
  try {
    return localStorage.getItem(LANG_KEY) === "fr" ? "fr" : "en";
  } catch {
    return "en";
  }
}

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
    <main className="page-fade-in">
      <Hero />
      <TrustBar />
      <NewArrivals />
      <About />
      <Gallery />
    </main>
  );
}

function Routes() {
  const { path } = useRouter();
  const { lang } = useContext(LanguageContext);
  useTrackPageView(path, lang);
  const productMatch = path.match(/^\/product\/([\w-]+)\/?$/);
  const normalizedPath = normalizePath(path);
  const isCart = normalizedPath === "/cart";
  const isAdmin = normalizedPath === "/admin";
  const isHome = HOME_PATHS.includes(normalizedPath);

  // Admin panel renders standalone, without the storefront chrome
  if (isAdmin) {
    return (
      <>
        <Seo path={path} lang={lang} />
        <Suspense fallback={<PageFallback />}>
          <AdminPage />
        </Suspense>
      </>
    );
  }

  let page = isHome ? <Home /> : <NotFoundPage />;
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
      <Seo path={path} lang={lang} />
      <AnnouncementBar />
      <Nav />
      {page}
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState(loadLang);

  useEffect(() => {
    try { localStorage.setItem(LANG_KEY, lang); } catch { /* storage blocked */ }
  }, [lang]);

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
