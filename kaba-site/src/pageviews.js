import { useEffect } from "react";
import { supabase } from "./supabase";

function getVisitorId() {
  const key = "kaba-visitor";
  let id = localStorage.getItem(key);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(key, id);
  }
  return id;
}

/* Records one page view per path change. Silently no-ops if Supabase isn't configured. */
export function useTrackPageView(path, lang) {
  useEffect(() => {
    if (!supabase) return;
    if (path === "/admin" || path === "/admin/") return; // don't count the owner's own visits
    supabase.from("page_views").insert({
      path,
      lang,
      visitor_id: getVisitorId(),
    }).then(({ error }) => {
      if (error) console.warn("page view tracking failed:", error.message);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path]);
}
