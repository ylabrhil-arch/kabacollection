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
  };
}

let cache = null; // raw rows, shared across components for the session

export function useProducts(lang) {
  const staticItems = T[lang].arrivals.items;
  const [rows, setRows] = useState(cache);

  useEffect(() => {
    if (cache) return;
    const controller = new AbortController();

    const loadProducts = async () => {
      try {
        const data = await fetchPublicProducts(controller.signal);
        if (controller.signal.aborted || data.length === 0) return;
        cache = data;
        setRows(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.warn("product loading failed:", error.message);
        }
      }
    };

    loadProducts();
    return () => controller.abort();
  }, []);

  // Fall back to the built-in list until Supabase is configured and reachable
  const products = rows ? rows.map(r => mapRow(r, lang)) : staticItems;
  return { products, live: !!rows };
}

export function invalidateProductsCache() {
  cache = null;
}
