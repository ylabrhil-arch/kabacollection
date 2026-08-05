import { useEffect, useState } from "react";
import { T } from "./i18n";
import { fetchPublicProducts } from "./publicApi";

function optimizedImageUrl(url) {
  if (typeof url !== "string") return url;
  return url.startsWith("/uploads/products/")
    ? url.replace(/\.jpe?g$/i, ".webp")
    : url;
}

// Map a DB row to the shape components already use
function mapRow(row, lang) {
  const fr = lang === "fr";
  return {
    slug: row.slug,
    images: (row.images ?? []).map(optimizedImageUrl),
    name: fr ? row.name_fr : row.name_en,
    desc: fr ? row.desc_fr : row.desc_en,
    tag: fr ? row.tag_fr : row.tag_en,
    price: `${Number(row.price)} MAD`,
    collection: row.collection ?? "",
    sizes: row.sizes ?? [],
    soldOut: row.sold_out === true,
  };
}

let cache = null;    // raw rows, shared across components for the session
let inflight = null; // shared request, so multiple consumers fetch only once

function loadRows() {
  if (cache) return Promise.resolve(cache);
  if (!inflight) {
    inflight = fetchPublicProducts()
      .then((data) => {
        inflight = null;
        if (Array.isArray(data) && data.length > 0) cache = data;
        return cache; // null when unreachable/empty, so callers keep the fallback
      })
      .catch((error) => {
        inflight = null;
        throw error;
      });
  }
  return inflight;
}

/* Raw Supabase rows, shared by the storefront and the SEO tags. */
export function useProductRows() {
  const [rows, setRows] = useState(cache);

  useEffect(() => {
    if (cache) return;
    let cancelled = false;

    loadRows()
      .then((data) => { if (!cancelled && data) setRows(data); })
      .catch((error) => { console.warn("product loading failed:", error.message); });

    return () => { cancelled = true; };
  }, []);

  return { rows: rows ?? [], loaded: !!rows };
}

export function useProducts(lang) {
  const staticItems = T[lang].arrivals.items;
  const { rows, loaded } = useProductRows();

  // Fall back to the built-in list until Supabase is configured and reachable
  const products = loaded ? rows.map(r => mapRow(r, lang)) : staticItems;
  return { products, live: loaded };
}

export function invalidateProductsCache() {
  cache = null;
  inflight = null;
}
