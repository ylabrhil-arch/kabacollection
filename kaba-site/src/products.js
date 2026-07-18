import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import { T } from "./i18n";

// Map a DB row to the shape components already use
function mapRow(row, lang) {
  const fr = lang === "fr";
  return {
    slug: row.slug,
    images: row.images ?? [],
    name: fr ? row.name_fr : row.name_en,
    desc: fr ? row.desc_fr : row.desc_en,
    tag: fr ? row.tag_fr : row.tag_en,
    price: `${Number(row.price)} MAD`,
    collection: row.collection ?? "",
  };
}

let cache = null; // raw rows, shared across components for the session

export function useProducts(lang) {
  const staticItems = T[lang].arrivals.items;
  const [rows, setRows] = useState(cache);

  useEffect(() => {
    if (!supabase || cache) return;
    let cancelled = false;
    supabase
      .from("products")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true })
      .then(({ data, error }) => {
        if (cancelled || error || !data || data.length === 0) return;
        cache = data;
        setRows(data);
      });
    return () => { cancelled = true; };
  }, []);

  // Fall back to the built-in list until Supabase is configured and reachable
  const products = rows ? rows.map(r => mapRow(r, lang)) : staticItems;
  return { products, live: !!rows };
}

export function invalidateProductsCache() {
  cache = null;
}
