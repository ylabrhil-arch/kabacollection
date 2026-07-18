import { useEffect } from "react";
import { recordPublicPageView } from "./publicApi";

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

    const track = async () => {
      try {
        await recordPublicPageView({
          path,
          lang,
          visitor_id: getVisitorId(),
        });
      } catch (error) {
        console.warn("page view tracking failed:", error.message);
      }
    };

    let taskId;
    if ("requestIdleCallback" in window) {
      taskId = window.requestIdleCallback(track, { timeout: 3000 });
    } else {
      taskId = window.setTimeout(track, 0);
    }

    return () => {
      if ("cancelIdleCallback" in window) window.cancelIdleCallback(taskId);
      else window.clearTimeout(taskId);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path]);
}
