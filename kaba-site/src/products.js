import { useEffect, useMemo, useSyncExternalStore } from "react";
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
  // French falls back to English so a half-filled product never shows a gap
  const text = (key) => (fr && row[`${key}_fr`]) || row[`${key}_en`] || "";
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
    longDesc: text("long_desc"),
    fabric: text("fabric"),
    details: text("details"),
  };
}

export const mapRows = (rows, lang) => rows.map(r => mapRow(r, lang));

/* One catalogue shared by every component, so a refresh updates them all.
   status: "idle" | "ready" | "empty" (not configured / no rows) | "failed" */
const IDLE = { rows: null, status: "idle" };
let store = IDLE;
let inflight = null; // shared request, so multiple consumers fetch only once
const listeners = new Set();

function setStore(next) {
  store = next;
  listeners.forEach(notify => notify());
}

function subscribe(notify) {
  listeners.add(notify);
  return () => listeners.delete(notify);
}

/* Fetches the live catalogue. Resolves to the rows, or null when unavailable.
   Rows already on screen are kept if the request fails. */
export function refreshProducts() {
  if (inflight) return inflight;

  const request = fetchPublicProducts()
    .then((data) => {
      const rows = Array.isArray(data) && data.length > 0 ? data : null;
      if (inflight === request) setStore({ rows, status: rows ? "ready" : "empty" });
      return rows;
    })
    .catch((error) => {
      console.warn("product loading failed:", error.message);
      if (inflight === request && !store.rows) setStore({ rows: null, status: "failed" });
      return null;
    })
    .finally(() => { if (inflight === request) inflight = null; });

  inflight = request;
  return request;
}

const NO_ROWS = [];

/* Raw Supabase rows, shared by the storefront and the SEO tags. */
export function useProductRows() {
  const { rows, status } = useSyncExternalStore(subscribe, () => store);

  useEffect(() => {
    if (!store.rows) refreshProducts();
  }, []);

  return { rows: rows ?? NO_ROWS, loaded: !!rows, status };
}

export function useProducts(lang) {
  const staticItems = T[lang].arrivals.items;
  const { rows, loaded, status } = useProductRows();

  // Fall back to the built-in list until Supabase is configured and reachable
  const products = useMemo(
    () => (loaded ? mapRows(rows, lang) : staticItems),
    [rows, loaded, lang, staticItems],
  );
  return { products, live: loaded, status };
}

export function invalidateProductsCache() {
  inflight = null;
  setStore(IDLE);
}
