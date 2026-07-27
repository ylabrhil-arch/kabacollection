import { useEffect, useMemo } from "react";
import { SITE, getSeoMetadata, getStructuredData, isProductPath, seoProductFromRow } from "../seo.config";
import { useProductRows } from "./products";

function upsertMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!content) {
    element?.remove();
    return;
  }
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

function upsertCanonical(href) {
  let element = document.head.querySelector('link[rel="canonical"]');
  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", "canonical");
    document.head.appendChild(element);
  }
  element.setAttribute("href", href);
}

function usePageSeo(path, lang, products, productsLoaded) {
  useEffect(() => {
    // On a product page, wait for the live catalogue before touching the head —
    // otherwise an unknown slug would briefly be tagged "Page Not Found"/noindex,
    // overwriting the correct prerendered tags.
    if (isProductPath(path) && !productsLoaded) return;

    const metadata = getSeoMetadata(path, lang, products);
    const structuredData = getStructuredData(metadata);

    document.documentElement.lang = lang;
    document.title = metadata.title;
    upsertCanonical(metadata.canonical);

    upsertMeta("name", "description", metadata.description);
    upsertMeta("name", "robots", metadata.robots);
    upsertMeta("name", "author", SITE.name);
    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", metadata.title);
    upsertMeta("name", "twitter:description", metadata.description);
    upsertMeta("name", "twitter:image", metadata.image);
    upsertMeta("name", "twitter:image:alt", metadata.imageAlt);

    upsertMeta("property", "og:type", metadata.kind === "product" ? "product" : "website");
    upsertMeta("property", "og:site_name", SITE.name);
    upsertMeta("property", "og:title", metadata.title);
    upsertMeta("property", "og:description", metadata.description);
    upsertMeta("property", "og:url", metadata.canonical);
    upsertMeta("property", "og:image", metadata.image);
    upsertMeta("property", "og:image:alt", metadata.imageAlt);
    upsertMeta("property", "og:locale", lang === "fr" ? "fr_MA" : "en_MA");
    upsertMeta("property", "product:price:amount", metadata.product ? String(metadata.product.price) : null);
    upsertMeta("property", "product:price:currency", metadata.product ? "MAD" : null);

    let script = document.getElementById("seo-structured-data");
    if (!structuredData) {
      script?.remove();
      return;
    }
    if (!script) {
      script = document.createElement("script");
      script.id = "seo-structured-data";
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(structuredData).replace(/</g, "\\u003c");
  }, [path, lang, products, productsLoaded]);
}

export default function Seo({ path, lang }) {
  const { rows, loaded } = useProductRows();
  const products = useMemo(() => rows.map(seoProductFromRow), [rows]);
  usePageSeo(path, lang, products, loaded);
  return null;
}
