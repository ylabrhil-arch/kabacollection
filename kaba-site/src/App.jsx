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
import { LanguageContext } from "./i18n";
import { RouterProvider, useRouter } from "./router";
import { CartProvider } from "./cart";
import { useTrackPageView } from "./pageviews";
import Seo from "./seo";
import { HOME_PATHS, normalizePath } from "../seo.config";
import "./App.css";

const HOME_SECTIONS = ["about", "new-arrivals", "gallery"];
const ProductPage = lazy(() => import("./components/ProductPage"));
const CartPage = lazy(() => import("./components/CartPage"));
const AdminPage = lazy(() => import("./components/AdminPage"));

function PageFallback() {
  return <div aria-busy="true" style={{ minHeight: "60vh" }} />;
}

function NotFoundPage() {
  const { lang } = useContext(LanguageContext);
  const french = lang === "fr";
  return (
    <main style={{ minHeight: "60vh", padding: "120px 2rem", textAlign: "center" }}>
      <p className="pill-tag" style={{ marginBottom: "1.5rem" }}>404</p>
      <h1 className="heading-editorial" style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", marginBottom: "1.25rem" }}>
        {french ? "Page introuvable" : "Page not found"}
      </h1>
      <p className="text-body" style={{ marginBottom: "2rem" }}>
        {french ? "Cette page n’existe pas ou a été déplacée." : "This page does not exist or has been moved."}
      </p>
      <a href="/" className="btn-pill btn-pill-outline no-underline">
        {french ? "Retour à l’accueil" : "Back to home"}
      </a>
    </main>
  );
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
