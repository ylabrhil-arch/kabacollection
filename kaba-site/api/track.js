// Records a page view, enriched with the visitor's country (from Vercel's
// geo header — only the 2-letter code, never the IP) and OS (from the
// User-Agent). Runs on Vercel; the site posts here instead of straight to
// Supabase so the browser never has to know either value.

function detectOs(userAgent) {
  const ua = userAgent || "";
  if (/iPhone|iPad|iPod/i.test(ua)) return "iOS";
  if (/Android/i.test(ua)) return "Android";
  if (/Windows/i.test(ua)) return "Windows";
  if (/Macintosh|Mac OS X/i.test(ua)) return "macOS";
  if (/Linux/i.test(ua)) return "Linux";
  return "Other";
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  const supabaseUrl = process.env.VITE_SUPABASE_URL;
  const anonKey = process.env.VITE_SUPABASE_ANON_KEY;
  if (!supabaseUrl || !anonKey) {
    res.status(503).json({ error: "Backend not configured" });
    return;
  }

  const { path, lang, visitor_id } = req.body || {};
  if (typeof path !== "string" || typeof visitor_id !== "string") {
    res.status(400).json({ error: "Bad request" });
    return;
  }

  const row = {
    path: path.slice(0, 200),
    lang: typeof lang === "string" ? lang.slice(0, 8) : "en",
    visitor_id: visitor_id.slice(0, 64),
    country: req.headers["x-vercel-ip-country"] || "",
    os: detectOs(req.headers["user-agent"]),
  };

  const response = await fetch(`${supabaseUrl}/rest/v1/page_views`, {
    method: "POST",
    headers: {
      apikey: anonKey,
      Authorization: `Bearer ${anonKey}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify(row),
  });

  if (!response.ok) {
    res.status(502).json({ error: `Insert failed (${response.status})` });
    return;
  }

  res.status(204).end();
}
