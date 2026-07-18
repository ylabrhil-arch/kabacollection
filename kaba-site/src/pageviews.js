import { useEffect } from "react";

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
    if (path === "/admin" || path === "/admin/") return; // don't count the owner's own visits
    let cancelled = false;

    const track = async () => {
      const { supabase } = await import("./supabase");
      if (!supabase || cancelled) return;
      const { error } = await supabase.from("page_views").insert({
        path,
        lang,
        visitor_id: getVisitorId(),
      });
      if (error) console.warn("page view tracking failed:", error.message);
    };

    let taskId;
    if ("requestIdleCallback" in window) {
      taskId = window.requestIdleCallback(track, { timeout: 3000 });
    } else {
      taskId = window.setTimeout(track, 0);
    }

    return () => {
      cancelled = true;
      if ("cancelIdleCallback" in window) window.cancelIdleCallback(taskId);
      else window.clearTimeout(taskId);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path]);
}
