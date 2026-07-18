const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const configured = Boolean(supabaseUrl && anonKey);

function apiHeaders(extra = {}) {
  return {
    apikey: anonKey,
    Authorization: `Bearer ${anonKey}`,
    ...extra,
  };
}

export async function fetchPublicProducts(signal) {
  if (!configured) return [];

  const url = new URL("/rest/v1/products", supabaseUrl);
  url.searchParams.set("select", "*");
  url.searchParams.set("order", "sort_order.asc,created_at.asc");

  const response = await fetch(url, {
    headers: apiHeaders(),
    signal,
  });

  if (!response.ok) {
    throw new Error(`Product request failed (${response.status})`);
  }

  return response.json();
}

export async function recordPublicPageView(pageView) {
  if (!configured) return;

  const url = new URL("/rest/v1/page_views", supabaseUrl);
  const response = await fetch(url, {
    method: "POST",
    headers: apiHeaders({
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    }),
    body: JSON.stringify(pageView),
    keepalive: true,
  });

  if (!response.ok) {
    throw new Error(`Page view request failed (${response.status})`);
  }
}
