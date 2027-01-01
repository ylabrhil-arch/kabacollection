import { useEffect, useState } from "react";
import { Trash2, Plus, LogOut, Package, ClipboardList, Loader2, Pencil, X, BarChart3, Eye, Users } from "lucide-react";
import { supabase } from "../supabase";
import { invalidateProductsCache } from "../products";
import { compressImage, formatBytes, SKIP_BELOW } from "../imageCompress";
import Logo from "./Logo";

const field = {
  width: "100%", padding: "12px 14px", borderRadius: "10px",
  border: "1px solid var(--color-surface-border)", background: "var(--color-bg)",
  fontFamily: "var(--font-sans)", fontSize: "0.9rem", color: "var(--color-text)",
  outline: "none",
};

const label = {
  fontFamily: "var(--font-sans)", fontSize: "0.75rem", fontWeight: 500,
  color: "var(--color-text-muted)", display: "block", margin: "14px 0 6px",
};

const slugify = (s) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

const STANDARD_SIZES = ["S", "M", "L", "XL", "XXL"];
const LEGACY_SIZES = STANDARD_SIZES.slice(0, 4);
const EMPTY_FORM = {
  name_en: "", name_fr: "", desc_en: "", desc_fr: "", tag_en: "", tag_fr: "",
  price: "", collection: "", sizes: STANDARD_SIZES, sold_out: false,
  long_desc_en: "", long_desc_fr: "", fabric_en: "", fabric_fr: "", details_en: "", details_fr: "",
};
// Columns added by migration-product-details.sql
const DETAIL_KEYS = ["long_desc_en", "long_desc_fr", "fabric_en", "fabric_fr", "details_en", "details_fr"];

const BUCKET_MARKER = "/product-images/";
const storagePath = (url) => decodeURIComponent(url.split(BUCKET_MARKER)[1]);

const normalizeSize = (value) => value.trim().replace(/\s+/g, " ").toUpperCase();

export default function AdminPage() {
  const [session, setSession] = useState(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    if (!supabase) { setChecked(true); return; }
    supabase.auth.getSession().then(({ data }) => { setSession(data.session); setChecked(true); });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => sub.subscription.unsubscribe();
  }, []);

  if (!supabase) {
    return (
      <Shell>
        <p className="text-body" style={{ maxWidth: 480, textAlign: "center", margin: "0 auto" }}>
          The store backend is not connected yet. Add <code>VITE_SUPABASE_URL</code> and{" "}
          <code>VITE_SUPABASE_ANON_KEY</code> to the site's environment variables, then rebuild.
        </p>
      </Shell>
    );
  }

  if (!checked) return <Shell><Spinner /></Shell>;
  if (!session) return <Shell><Login /></Shell>;
  return <Shell email={session.user.email}><Dashboard /></Shell>;
}

function Shell({ children, email }) {
  return (
    <div style={{ minHeight: "100vh", background: "var(--color-bg-alt)" }}>
      <header style={{
        background: "var(--color-bg)", borderBottom: "1px solid var(--color-surface-border)",
        padding: "0 2rem", height: 72, display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <Logo size={0.85} />
          <span className="pill-tag" style={{ padding: "4px 12px", fontSize: "0.7rem" }}>Admin</span>
        </div>
        {email && (
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <span style={{ fontFamily: "var(--font-sans)", fontSize: "0.8rem", color: "var(--color-text-muted)" }}>{email}</span>
            <button
              onClick={() => supabase.auth.signOut()}
              className="btn-pill btn-pill-outline"
              style={{ padding: "8px 18px", fontSize: "0.8rem", cursor: "pointer" }}
            >
              <LogOut size={14} /> Sign out
            </button>
          </div>
        )}
      </header>
      <main style={{ maxWidth: 1000, margin: "0 auto", padding: "3rem 1.5rem 6rem" }}>{children}</main>
    </div>
  );
}

function Spinner() {
  return (
    <div style={{ display: "flex", justifyContent: "center", padding: "4rem" }}>
      <Loader2 size={28} className="admin-spin" color="var(--color-text-muted)" />
      <style>{`.admin-spin { animation: adminspin 1s linear infinite; } @keyframes adminspin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true); setError(null);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setError(error.message);
    setBusy(false);
  };

  return (
    <form onSubmit={submit} style={{
      maxWidth: 380, margin: "3rem auto", background: "var(--color-bg)",
      border: "1px solid var(--color-surface-border)", borderRadius: 16, padding: "2rem",
    }}>
      <h1 className="heading-editorial" style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>Store Admin</h1>
      <p className="text-body" style={{ fontSize: "0.85rem", marginBottom: "0.5rem" }}>Sign in to manage products and orders.</p>
      <label style={label}>Email</label>
      <input style={field} type="email" value={email} onChange={e => setEmail(e.target.value)} required autoComplete="username" />
      <label style={label}>Password</label>
      <input style={field} type="password" value={password} onChange={e => setPassword(e.target.value)} required autoComplete="current-password" />
      {error && <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.8rem", color: "#B3261E", marginTop: 12 }}>{error}</p>}
      <button type="submit" disabled={busy} className="btn-pill btn-pill-solid" style={{ width: "100%", justifyContent: "center", marginTop: 20, cursor: "pointer", opacity: busy ? 0.6 : 1 }}>
        {busy ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}

function Dashboard() {
  const [tab, setTab] = useState("products");
  return (
    <>
      <div style={{ display: "flex", gap: 8, marginBottom: "2rem" }}>
        {[["products", "Products", Package], ["orders", "Orders", ClipboardList], ["analytics", "Analytics", BarChart3]].map(([key, name, Icon]) => (
          <button key={key} onClick={() => setTab(key)} className="btn-pill" style={{
            cursor: "pointer", padding: "10px 24px", fontSize: "0.85rem",
            border: "1.5px solid " + (tab === key ? "var(--color-text)" : "var(--color-surface-border)"),
            background: tab === key ? "var(--color-text)" : "var(--color-bg)",
            color: tab === key ? "var(--color-bg)" : "var(--color-text)",
          }}>
            <Icon size={15} /> {name}
          </button>
        ))}
      </div>
      {tab === "products" ? <Products /> : tab === "orders" ? <Orders /> : <Analytics />}
    </>
  );
}

/* ================= PRODUCTS ================= */

/* Replaces heavy photos already in the store with full-resolution WebP copies.
   The originals stay in Supabase Storage, so nothing is lost if a copy is wrong. */
async function optimizeStoredPhotos(rows, onProgress) {
  const jobs = rows.flatMap(row => (row.images || [])
    .filter(url => url.includes(BUCKET_MARKER))
    .map(url => ({ row, url })));
  const replacements = new Map();
  let savedBytes = 0;
  let replaced = 0;
  let failed = 0;

  for (const [i, { row, url }] of jobs.entries()) {
    onProgress(`Checking photo ${i + 1} of ${jobs.length}…`);
    try {
      const head = await fetch(url, { method: "HEAD" });
      if (!head.ok) throw new Error(`HTTP ${head.status}`);
      const size = Number(head.headers.get("content-length"));
      if (size && size < SKIP_BELOW) continue;

      onProgress(`Optimising photo ${i + 1} of ${jobs.length}…`);
      const response = await fetch(url);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const blob = await response.blob();
      const source = new File([blob], storagePath(url).split("/").pop(), { type: blob.type });
      const result = await compressImage(source);
      // Re-encoding for a tiny gain isn't worth it
      if (!result.changed || result.bytes > result.originalBytes * 0.8) continue;

      const path = `${row.slug}/${Date.now()}-opt-${i}.webp`;
      const { error } = await supabase.storage.from("product-images").upload(path, result.file, {
        upsert: false, cacheControl: "31536000", contentType: result.file.type,
      });
      if (error) throw error;
      replacements.set(url, {
        url: supabase.storage.from("product-images").getPublicUrl(path).data.publicUrl,
        saved: result.originalBytes - result.bytes,
      });
    } catch (err) {
      console.warn("photo not optimised:", url, err.message);
      failed++;
    }

    // Save each product as soon as its last photo is done
    if (jobs[i + 1]?.row !== row) await saveRow(row);
  }
  // Products whose last photo was skipped above
  for (const row of rows) await saveRow(row);
  return { replaced, savedBytes, failed };

  async function saveRow(row) {
    const pending = (row.images || []).filter(url => replacements.has(url));
    if (pending.length === 0) return;
    try {
      // Re-read first, so an edit made meanwhile isn't overwritten
      const { data: current, error: readError } = await supabase.from("products").select("images").eq("id", row.id).single();
      if (readError) throw readError;
      const images = current.images.map(url => replacements.get(url)?.url ?? url);
      const { data, error } = await supabase.from("products").update({ images }).eq("id", row.id).select("id");
      if (error) throw error;
      if (!data.length) throw new Error("update not allowed");
      pending.forEach(url => { savedBytes += replacements.get(url).saved; replaced++; });
    } catch (err) {
      console.warn("product photos not updated:", row.slug, err.message);
      failed += pending.length;
    }
    pending.forEach(url => replacements.delete(url));
  }
}

function Products() {
  const [rows, setRows] = useState(null);
  const [notice, setNotice] = useState(null);
  const [optimizing, setOptimizing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState(null);

  const load = () => {
    supabase.from("products").select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true })
      .then(({ data, error }) => error ? setError(error.message) : setRows(data));
  };
  useEffect(load, []);

  const afterSave = (savedBytes) => {
    setNotice(savedBytes > 0
      ? `Product saved — photos are ${formatBytes(savedBytes)} lighter than the originals.`
      : "Product saved.");
    invalidateProductsCache();
    load();
  };

  const optimizePhotos = async () => {
    if (!confirm("Replace heavy photos with lighter full-resolution copies? The originals stay in Supabase Storage.")) return;
    setNotice(null);
    setOptimizing("Starting…");
    try {
      const { replaced, savedBytes, failed } = await optimizeStoredPhotos(rows, setOptimizing);
      setNotice([
        replaced ? `${replaced} photo(s) optimised, ${formatBytes(savedBytes)} lighter.` : "No photo was replaced.",
        failed ? `${failed} could not be processed and were left as they were.` : "",
      ].filter(Boolean).join(" "));
    } finally {
      setOptimizing(null);
      invalidateProductsCache();
      load();
    }
  };

  const remove = async (row) => {
    if (!confirm(`Delete "${row.name_en}"? This cannot be undone.`)) return;
    const { error } = await supabase.from("products").delete().eq("id", row.id);
    if (error) { setError(error.message); return; }
    // Best-effort cleanup of uploaded images (ignores the built-in /uploads/ ones)
    const paths = (row.images || [])
      .filter(u => u.includes("/product-images/"))
      .map(u => decodeURIComponent(u.split("/product-images/")[1]));
    if (paths.length) await supabase.storage.from("product-images").remove(paths);
    invalidateProductsCache();
    load();
  };

  if (error) return <p style={{ color: "#B3261E", fontFamily: "var(--font-sans)" }}>{error}</p>;
  if (!rows) return <Spinner />;

  return (
    <>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
        <h2 className="heading-editorial" style={{ fontSize: "1.4rem" }}>Products ({rows.length})</h2>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "flex-end" }}>
          {/* Editing is paused while photos are being replaced, and vice versa */}
          <button onClick={optimizePhotos} disabled={!!optimizing || showForm || !!editing} className="btn-pill btn-pill-outline" style={{ cursor: "pointer", padding: "10px 22px", fontSize: "0.85rem", opacity: optimizing || showForm || editing ? 0.6 : 1 }}>
            {optimizing || "Optimise photos"}
          </button>
          <button onClick={() => { setEditing(null); setNotice(null); setShowForm(s => !s); }} disabled={!!optimizing} className="btn-pill btn-pill-solid" style={{ cursor: "pointer", padding: "10px 22px", fontSize: "0.85rem", opacity: optimizing ? 0.6 : 1 }}>
            <Plus size={15} /> {showForm ? "Close" : "Add Product"}
          </button>
        </div>
      </div>

      {notice && (
        <p role="status" style={{ fontFamily: "var(--font-sans)", fontSize: "0.85rem", fontWeight: 500, color: "var(--color-accent-dim)", marginBottom: "1.25rem" }}>{notice}</p>
      )}

      {editing ? (
        <ProductForm
          key={editing.id}
          existing={editing}
          collections={[...new Set(rows.map(r => r.collection).filter(Boolean))]}
          onSaved={(bytes) => { setEditing(null); afterSave(bytes); }}
          onCancel={() => setEditing(null)}
        />
      ) : showForm ? (
        <ProductForm
          collections={[...new Set(rows.map(r => r.collection).filter(Boolean))]}
          onSaved={(bytes) => { setShowForm(false); afterSave(bytes); }}
          onCancel={() => setShowForm(false)}
        />
      ) : null}

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {rows.map(row => (
          <div key={row.id} style={{
            display: "grid", gridTemplateColumns: "56px 1fr auto auto auto", gap: 16, alignItems: "center",
            background: "var(--color-bg)", border: "1px solid var(--color-surface-border)", borderRadius: 12, padding: "10px 14px",
            outline: editing?.id === row.id ? "2px solid var(--color-accent)" : "none",
          }}>
            <div style={{ width: 56, height: 70, borderRadius: 8, overflow: "hidden", background: "var(--color-bg-alt)" }}>
              {row.images?.[0] && <img src={row.images[0]} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />}
            </div>
            <div>
              <div style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: "0.9rem", display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                {row.name_en}
                {row.sold_out && (
                  <span style={{
                    fontSize: "0.65rem", fontWeight: 500, letterSpacing: "0.06em", textTransform: "uppercase",
                    background: "var(--color-text)", color: "var(--color-bg)", padding: "3px 9px", borderRadius: 999,
                  }}>
                    Sold out
                  </span>
                )}
              </div>
              <div style={{ fontFamily: "var(--font-sans)", fontSize: "0.8rem", color: "var(--color-text-muted)" }}>
                {row.collection ? `${row.collection} · ` : ""}{row.name_fr} · {row.images?.length ?? 0} photo(s)
              </div>
              <div style={{ fontFamily: "var(--font-sans)", fontSize: "0.75rem", color: "var(--color-text-muted)", marginTop: 3 }}>
                Sizes: {(row.sizes?.length ? row.sizes : LEGACY_SIZES).join(" · ")}
              </div>
            </div>
            <div style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: "0.9rem" }}>{Number(row.price)} MAD</div>
            <button disabled={!!optimizing} onClick={() => { setShowForm(false); setNotice(null); setEditing(row); window.scrollTo({ top: 0, behavior: "smooth" }); }} aria-label="Edit" style={{ background: "none", border: "none", cursor: "pointer", color: "var(--color-text)", padding: 8 }}>
              <Pencil size={17} strokeWidth={1.5} />
            </button>
            <button disabled={!!optimizing} onClick={() => remove(row)} aria-label="Delete" style={{ background: "none", border: "none", cursor: "pointer", color: "#B3261E", padding: 8 }}>
              <Trash2 size={18} strokeWidth={1.5} />
            </button>
          </div>
        ))}
        {rows.length === 0 && <p className="text-body">No products yet — add your first one.</p>}
      </div>
    </>
  );
}

function ProductForm({ existing, collections = [], onSaved, onCancel }) {
  const isEdit = !!existing;
  const [form, setForm] = useState(existing ? {
    name_en: existing.name_en ?? "", name_fr: existing.name_fr ?? "",
    desc_en: existing.desc_en ?? "", desc_fr: existing.desc_fr ?? "",
    tag_en: existing.tag_en ?? "", tag_fr: existing.tag_fr ?? "",
    price: String(existing.price ?? ""),
    collection: existing.collection ?? "",
    sizes: existing.sizes?.length ? existing.sizes : LEGACY_SIZES,
    sold_out: existing.sold_out === true,
    ...Object.fromEntries(DETAIL_KEYS.map(k => [k, existing[k] ?? ""])),
  } : EMPTY_FORM);
  const [keptImages, setKeptImages] = useState(existing?.images ?? []);
  const [files, setFiles] = useState([]);
  const [newSize, setNewSize] = useState("");
  const [progress, setProgress] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const removeKept = (url) => setKeptImages(imgs => imgs.filter(u => u !== url));
  const toggleSize = (size) => {
    setForm(f => ({
      ...f,
      sizes: f.sizes.includes(size)
        ? f.sizes.filter(item => item !== size)
        : [...f.sizes, size],
    }));
    setError(null);
  };
  const addCustomSize = () => {
    const size = normalizeSize(newSize);
    if (!size) return;
    setForm(f => ({ ...f, sizes: f.sizes.includes(size) ? f.sizes : [...f.sizes, size] }));
    setNewSize("");
    setError(null);
  };

  const submit = async (e) => {
    e.preventDefault();
    if (keptImages.length + files.length === 0) { setError("Please keep or add at least one photo."); return; }
    if (form.sizes.length === 0) { setError("Please select or add at least one available size."); return; }
    setBusy(true); setError(null);
    try {
      const slug = isEdit ? existing.slug : (slugify(form.name_en) || `product-${Date.now()}`);
      const uploaded = [];
      let savedBytes = 0;
      for (const [i, file] of files.entries()) {
        setProgress({ step: "compress", index: i + 1, total: files.length });
        // Shrink before upload — full-size phone photos are what burn the storage quota
        const { file: toUpload, originalBytes, bytes } = await compressImage(file);
        savedBytes += originalBytes - bytes;

        setProgress({ step: "upload", index: i + 1, total: files.length });
        const ext = (toUpload.name.split(".").pop() || "jpg").toLowerCase();
        const path = `${slug}/${Date.now()}-${i}.${ext}`;
        const { error: upErr } = await supabase.storage.from("product-images").upload(path, toUpload, {
          upsert: false,
          cacheControl: "31536000",
          contentType: toUpload.type,
        });
        if (upErr) throw upErr;
        const { data } = supabase.storage.from("product-images").getPublicUrl(path);
        uploaded.push(data.publicUrl);
      }
      setProgress(null);
      const images = [...keptImages, ...uploaded];
      const payload = {
        name_en: form.name_en, name_fr: form.name_fr || form.name_en,
        desc_en: form.desc_en, desc_fr: form.desc_fr || form.desc_en,
        tag_en: form.tag_en, tag_fr: form.tag_fr || form.tag_en,
        price: Number(form.price) || 0,
        collection: form.collection.trim(),
        sizes: form.sizes,
        sold_out: form.sold_out,
        images,
      };
      // Skip untouched detail fields, so saving still works before the migration has run
      DETAIL_KEYS.forEach(k => {
        const value = form[k].trim();
        if (value || existing?.[k]) payload[k] = value;
      });
      if (isEdit) {
        const { error: updErr } = await supabase.from("products").update(payload).eq("id", existing.id);
        if (updErr) throw updErr;
        // Best-effort cleanup of removed uploaded images
        const removed = (existing.images || []).filter(u => !images.includes(u) && u.includes("/product-images/"));
        const paths = removed.map(u => decodeURIComponent(u.split("/product-images/")[1]));
        if (paths.length) await supabase.storage.from("product-images").remove(paths);
      } else {
        const { error: insErr } = await supabase.from("products").insert({ ...payload, slug, sort_order: 99 });
        if (insErr) throw insErr;
      }
      onSaved(savedBytes);
    } catch (err) {
      const needsMigration = DETAIL_KEYS.some(k => err.message?.includes(`'${k}'`));
      setError(needsMigration
        ? "To save fabric, details or a long description, first run supabase/migration-product-details.sql in the Supabase SQL editor."
        : err.message);
    } finally {
      setProgress(null);
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} style={{
      background: "var(--color-bg)", border: "1px solid var(--color-surface-border)",
      borderRadius: 12, padding: "1.5rem", marginBottom: "2rem",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
        <h3 style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: "1rem" }}>
          {isEdit ? `Edit — ${existing.name_en}` : "New Product"}
        </h3>
        <button type="button" onClick={onCancel} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--color-text-muted)", padding: 4 }} aria-label="Cancel">
          <X size={18} />
        </button>
      </div>
      <div className="admin-form-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 20px" }}>
        <div><label style={label}>Name (English) *</label><input style={field} value={form.name_en} onChange={set("name_en")} required placeholder="Abaya Harmony — Black" /></div>
        <div><label style={label}>Name (French)</label><input style={field} value={form.name_fr} onChange={set("name_fr")} placeholder="Abaya Harmony en Noir" /></div>
        <div><label style={label}>Description (English)</label><input style={field} value={form.desc_en} onChange={set("desc_en")} placeholder="Satin-finish abaya…" /></div>
        <div><label style={label}>Description (French)</label><input style={field} value={form.desc_fr} onChange={set("desc_fr")} placeholder="Abaya satinée…" /></div>
        <div><label style={label}>Long description (English)</label><textarea style={{ ...field, resize: "vertical" }} rows={3} value={form.long_desc_en} onChange={set("long_desc_en")} /></div>
        <div><label style={label}>Long description (French)</label><textarea style={{ ...field, resize: "vertical" }} rows={3} value={form.long_desc_fr} onChange={set("long_desc_fr")} /></div>
        <div><label style={label}>Fabric (English)</label><input style={field} value={form.fabric_en} onChange={set("fabric_en")} placeholder="Chiffon" /></div>
        <div><label style={label}>Fabric (French)</label><input style={field} value={form.fabric_fr} onChange={set("fabric_fr")} placeholder="Mousseline" /></div>
        <div><label style={label}>Details (English)</label><input style={field} value={form.details_en} onChange={set("details_en")} placeholder="Floral print" /></div>
        <div><label style={label}>Details (French)</label><input style={field} value={form.details_fr} onChange={set("details_fr")} placeholder="Imprimé floral" /></div>
        <div><label style={label}>Color tag (English)</label><input style={field} value={form.tag_en} onChange={set("tag_en")} placeholder="Black" /></div>
        <div><label style={label}>Color tag (French)</label><input style={field} value={form.tag_fr} onChange={set("tag_fr")} placeholder="Noir" /></div>
        <div><label style={label}>Price (MAD) *</label><input style={field} type="number" min="0" value={form.price} onChange={set("price")} required placeholder="350" /></div>
        <div>
          <label style={label}>Collection</label>
          <input style={field} value={form.collection} onChange={set("collection")} list="collection-options" placeholder="Harmony" />
          <datalist id="collection-options">
            {collections.map(c => <option key={c} value={c} />)}
          </datalist>
        </div>
        <div style={{ gridColumn: "1 / -1" }}>
          <label style={{ ...label, display: "flex", alignItems: "center", gap: 10, cursor: "pointer", margin: "16px 0 0" }}>
            <input
              type="checkbox"
              checked={form.sold_out}
              onChange={(e) => setForm(f => ({ ...f, sold_out: e.target.checked }))}
              style={{ width: 16, height: 16, accentColor: "var(--color-text)", cursor: "pointer" }}
            />
            <span style={{ fontSize: "0.85rem", color: "var(--color-text)" }}>
              Sold out — shown on the site but cannot be added to cart
            </span>
          </label>
        </div>
        <div style={{ gridColumn: "1 / -1" }}>
          <label style={label}>Available sizes *</label>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {STANDARD_SIZES.map(size => {
              const selected = form.sizes.includes(size);
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => toggleSize(size)}
                  aria-pressed={selected}
                  style={{
                    minWidth: 52, padding: "9px 14px", borderRadius: 999, cursor: "pointer",
                    border: `1.5px solid ${selected ? "var(--color-text)" : "var(--color-surface-border)"}`,
                    background: selected ? "var(--color-accent)" : "transparent",
                    color: "var(--color-text)", fontFamily: "var(--font-sans)", fontSize: "0.82rem",
                  }}
                >
                  {size}
                </button>
              );
            })}
            {form.sizes.filter(size => !STANDARD_SIZES.includes(size)).map(size => (
              <button
                key={size}
                type="button"
                onClick={() => toggleSize(size)}
                aria-label={`Remove size ${size}`}
                title="Click to remove"
                style={{
                  padding: "9px 14px", borderRadius: 999, cursor: "pointer",
                  border: "1.5px solid var(--color-text)", background: "var(--color-accent)",
                  color: "var(--color-text)", fontFamily: "var(--font-sans)", fontSize: "0.82rem",
                  display: "inline-flex", alignItems: "center", gap: 6,
                }}
              >
                {size} <X size={12} />
              </button>
            ))}
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 10, maxWidth: 360 }}>
            <input
              style={field}
              value={newSize}
              onChange={e => setNewSize(e.target.value)}
              onKeyDown={e => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addCustomSize();
                }
              }}
              maxLength={20}
              placeholder="Custom size (for example 3XL)"
              aria-label="Custom product size"
            />
            <button
              type="button"
              onClick={addCustomSize}
              className="btn-pill btn-pill-outline"
              style={{ cursor: "pointer", flexShrink: 0, padding: "10px 16px" }}
            >
              <Plus size={14} /> Add
            </button>
          </div>
          <p className="text-body" style={{ fontSize: "0.75rem", marginTop: 7 }}>
            Select every size customers can order. Click a selected size to remove it.
          </p>
        </div>
        <div>
          <label style={label}>{isEdit ? "Add more photos" : "Photos * (first photo = cover)"}</label>
          <input style={{ ...field, padding: "9px 14px" }} type="file" accept="image/*" multiple onChange={e => setFiles([...e.target.files])} />
        </div>
      </div>

      {(keptImages.length > 0 || files.length > 0) && (
        <>
          <label style={label}>Photos (first = cover · tap × to remove)</label>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {keptImages.map((url) => (
              <div key={url} style={{ position: "relative" }}>
                <img src={url} alt="" style={{ width: 52, height: 66, objectFit: "cover", borderRadius: 8, border: "1px solid var(--color-surface-border)" }} />
                <button type="button" onClick={() => removeKept(url)} aria-label="Remove photo" style={{
                  position: "absolute", top: -6, right: -6, width: 20, height: 20, borderRadius: "50%",
                  background: "var(--color-text)", color: "var(--color-bg)", border: "none", cursor: "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <X size={12} />
                </button>
              </div>
            ))}
            {files.map((f, i) => (
              <img key={i} src={URL.createObjectURL(f)} alt="" style={{ width: 52, height: 66, objectFit: "cover", borderRadius: 8, border: "1px dashed var(--color-accent-dim)" }} />
            ))}
          </div>
        </>
      )}

      {files.length > 0 && !busy && (
        <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.78rem", color: "var(--color-text-muted)", marginTop: 12 }}>
          Photos are resized and converted to WebP before upload, so large phone pictures stay small.
        </p>
      )}
      {error && <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.8rem", color: "#B3261E", marginTop: 12 }}>{error}</p>}
      <div style={{ display: "flex", gap: 12, marginTop: 20, alignItems: "center" }}>
        <button type="submit" disabled={busy} className="btn-pill btn-pill-solid" style={{ cursor: "pointer", opacity: busy ? 0.6 : 1 }}>
          {progress
            ? `${progress.step === "compress" ? "Optimising" : "Uploading"} photo ${progress.index} of ${progress.total}…`
            : busy ? "Saving…" : (isEdit ? "Save Changes" : "Save Product")}
        </button>
        <button type="button" onClick={onCancel} className="btn-pill btn-pill-outline" style={{ cursor: "pointer" }}>
          Cancel
        </button>
      </div>
      <style>{`
        @media (max-width: 640px) {
          .admin-form-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </form>
  );
}

/* ================= ORDERS ================= */

const STATUSES = ["new", "confirmed", "delivered"];

function CustomerField({ label, value, link }) {
  if (!value) return null;
  return (
    <div style={{ fontFamily: "var(--font-sans)", fontSize: "0.82rem" }}>
      <span style={{ color: "var(--color-text-muted)" }}>{label}: </span>
      {link ? (
        <a href={link} target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-text)", fontWeight: 500 }}>{value}</a>
      ) : (
        <span style={{ color: "var(--color-text)", fontWeight: 500 }}>{value}</span>
      )}
    </div>
  );
}

function Orders() {
  const [rows, setRows] = useState(null);
  const [error, setError] = useState(null);

  const load = () => {
    supabase.from("orders").select("*")
      .order("created_at", { ascending: false })
      .then(({ data, error }) => error ? setError(error.message) : setRows(data));
  };
  useEffect(load, []);

  const setStatus = async (id, status) => {
    const { error } = await supabase.from("orders").update({ status }).eq("id", id);
    if (error) setError(error.message); else load();
  };

  const removeOrder = async (id) => {
    if (!confirm("Delete this order? This cannot be undone.")) return;
    const { error } = await supabase.from("orders").delete().eq("id", id);
    if (error) setError(error.message); else load();
  };

  if (error) return <p style={{ color: "#B3261E", fontFamily: "var(--font-sans)" }}>{error}</p>;
  if (!rows) return <Spinner />;

  return (
    <>
      <h2 className="heading-editorial" style={{ fontSize: "1.4rem", marginBottom: "1.5rem" }}>Orders ({rows.length})</h2>
      {rows.length === 0 && <p className="text-body">No orders yet. Orders appear here when a customer taps "Checkout on WhatsApp".</p>}
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {rows.map(o => (
          <div key={o.id} style={{ background: "var(--color-bg)", border: "1px solid var(--color-surface-border)", borderRadius: 12, padding: "14px 16px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
              <span style={{ fontFamily: "var(--font-sans)", fontSize: "0.8rem", color: "var(--color-text-muted)" }}>
                {new Date(o.created_at).toLocaleString()}
              </span>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: "0.9rem" }}>{Number(o.total)} MAD</span>
                <select value={o.status} onChange={e => setStatus(o.id, e.target.value)} style={{
                  ...field, width: "auto", padding: "6px 10px", fontSize: "0.8rem", cursor: "pointer",
                  background: o.status === "new" ? "var(--color-accent)" : "var(--color-bg)",
                }}>
                  {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                <button onClick={() => removeOrder(o.id)} aria-label="Delete order" style={{ background: "none", border: "none", cursor: "pointer", color: "#B3261E", padding: 6 }}>
                  <Trash2 size={16} strokeWidth={1.5} />
                </button>
              </div>
            </div>

            {(o.customer_name || o.customer_phone) ? (
              <div style={{
                margin: "12px 0 0", padding: "10px 12px", borderRadius: 10,
                background: "var(--color-bg-alt)", display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "4px 16px",
              }}>
                <CustomerField label="Customer" value={o.customer_name} />
                <CustomerField label="Phone" value={o.customer_phone} link={`https://wa.me/${String(o.customer_phone).replace(/[^\d]/g, "")}`} />
                <CustomerField label="City" value={o.customer_city} />
                <CustomerField label="Address" value={o.customer_address} />
              </div>
            ) : (
              <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.78rem", color: "var(--color-text-muted)", margin: "10px 0 0", fontStyle: "italic" }}>
                No delivery details — customer checked out directly on WhatsApp.
              </p>
            )}

            <ul style={{ margin: "10px 0 0", paddingLeft: 18 }}>
              {(o.items || []).map((it, i) => (
                <li key={i} style={{ fontFamily: "var(--font-sans)", fontSize: "0.85rem", color: "var(--color-text)", marginBottom: 2 }}>
                  {it.name} — {it.size} × {it.qty} ({it.price * it.qty} MAD)
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}

/* ================= ANALYTICS ================= */

function friendlyPath(p) {
  if (p === "/" || p === "") return "Home";
  if (p === "/cart" || p === "/cart/") return "Cart";
  const m = p.match(/^\/product\/([\w-]+)\/?$/);
  if (m) return `Product — ${m[1]}`;
  if (p === "/new-arrivals") return "New Arrivals (anchor)";
  if (p === "/about") return "About (anchor)";
  if (p === "/gallery") return "Gallery (anchor)";
  return p;
}

function StatTile({ icon: Icon, value, label }) {
  return (
    <div style={{
      flex: 1, minWidth: 160, background: "var(--color-bg)", border: "1px solid var(--color-surface-border)",
      borderRadius: 12, padding: "1.25rem 1.5rem",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--color-text-muted)", marginBottom: 10 }}>
        <Icon size={15} strokeWidth={1.5} />
        <span style={{ fontFamily: "var(--font-sans)", fontSize: "0.78rem" }}>{label}</span>
      </div>
      <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "2rem", color: "var(--color-text)", lineHeight: 1 }}>
        {value}
      </div>
    </div>
  );
}

function DailyBars({ days }) {
  const [hover, setHover] = useState(null);
  const max = Math.max(1, ...days.map(d => d.count));

  return (
    <div style={{ position: "relative" }}>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 140 }}>
        {days.map((d, i) => (
          <div
            key={i}
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(h => (h === i ? null : h))}
            style={{ flex: 1, height: "100%", display: "flex", alignItems: "flex-end", position: "relative", cursor: "default" }}
          >
            {hover === i && (
              <div style={{
                position: "absolute", bottom: "100%", left: "50%", transform: "translateX(-50%)",
                marginBottom: 6, background: "var(--color-text)", color: "var(--color-bg)",
                fontFamily: "var(--font-sans)", fontSize: "0.72rem", padding: "4px 8px",
                borderRadius: 6, whiteSpace: "nowrap", zIndex: 5,
              }}>
                {d.count} view{d.count === 1 ? "" : "s"} · {d.label}
              </div>
            )}
            <div style={{
              width: "100%",
              height: `${Math.max(3, (d.count / max) * 100)}%`,
              background: hover === i ? "var(--color-accent-dim)" : "var(--color-accent)",
              borderRadius: "4px 4px 0 0",
              transition: "background 0.15s ease",
            }} />
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
        {days.map((d, i) => (
          <div key={i} style={{
            flex: 1, textAlign: "center", fontFamily: "var(--font-sans)", fontSize: "0.65rem",
            color: "var(--color-text-muted)",
          }}>
            {i % 2 === 0 ? d.shortLabel : ""}
          </div>
        ))}
      </div>
    </div>
  );
}

function BreakdownCard({ title, entries }) {
  const max = Math.max(1, ...entries.map(([, c]) => c));
  return (
    <div style={{
      background: "var(--color-bg)", border: "1px solid var(--color-surface-border)",
      borderRadius: 12, padding: "1.5rem", flex: 1, minWidth: 260,
    }}>
      <h3 style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: "0.9rem", marginBottom: "1.25rem" }}>{title}</h3>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {entries.map(([name, count]) => (
          <div key={name}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
              <span style={{ fontFamily: "var(--font-sans)", fontSize: "0.82rem", color: "var(--color-text)" }}>{name}</span>
              <span style={{ fontFamily: "var(--font-sans)", fontSize: "0.82rem", color: "var(--color-text-muted)" }}>{count}</span>
            </div>
            <div style={{ height: 6, borderRadius: 999, background: "var(--color-bg-alt)", overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${(count / max) * 100}%`, background: "var(--color-accent)", borderRadius: 999 }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const MAX_VIEWS = 20000;

/* Supabase returns at most 1,000 rows per request, so read page by page. */
async function loadPageViews(since) {
  const until = new Date().toISOString(); // fixed end, so new visits don't shift the pages
  const views = [];
  let total = Infinity;
  while (views.length < Math.min(total, MAX_VIEWS)) {
    const { data, error, count } = await supabase.from("page_views").select("*", { count: "exact" })
      .gte("created_at", since)
      .lte("created_at", until)
      .order("created_at", { ascending: false })
      .order("id")
      .range(views.length, views.length + 999);
    if (error) throw error;
    total = count ?? total;
    if (data.length === 0) break;
    views.push(...data);
  }
  return views;
}

function Analytics() {
  const [rows, setRows] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const since = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
    loadPageViews(since).then(setRows, err => setError(err.message));
  }, []);

  if (error) {
    const notConfigured = /relation .* does not exist|could not find the table/i.test(error);
    return (
      <p style={{ color: notConfigured ? "var(--color-text-muted)" : "#B3261E", fontFamily: "var(--font-sans)", fontSize: "0.9rem" }}>
        {notConfigured
          ? "Analytics table not set up yet — run supabase/migration-page-views.sql in the Supabase SQL editor, then reload this page."
          : error}
      </p>
    );
  }
  if (!rows) return <Spinner />;

  const totalViews = rows.length;
  const uniqueVisitors = new Set(rows.map(r => r.visitor_id)).size;

  const days = [];
  for (let i = 13; i >= 0; i--) {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - i);
    days.push(d);
  }
  // Local calendar day — toISOString() is UTC and would shift days whenever local time is ahead of it
  const dayKey = (d) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  const counts = Object.fromEntries(days.map(d => [dayKey(d), 0]));
  rows.forEach(r => {
    const k = dayKey(new Date(r.created_at));
    if (k in counts) counts[k]++;
  });
  const dailyData = days.map(d => ({
    count: counts[dayKey(d)],
    label: d.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" }),
    shortLabel: d.toLocaleDateString(undefined, { day: "numeric", month: "short" }),
  }));

  const pathCounts = {};
  rows.forEach(r => { pathCounts[r.path] = (pathCounts[r.path] || 0) + 1; });
  const topPages = Object.entries(pathCounts).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const topMax = Math.max(1, ...topPages.map(([, c]) => c));

  // Country + OS breakdowns (columns exist once migration-visitor-info.sql has run;
  // older rows without them are grouped as "Unknown")
  const countBy = (key) => {
    const acc = {};
    rows.forEach(r => { const v = r[key] || ""; acc[v] = (acc[v] || 0) + 1; });
    return Object.entries(acc).sort((a, b) => b[1] - a[1]).slice(0, 6);
  };
  const countryName = (code) => {
    if (!code) return "Unknown";
    try { return new Intl.DisplayNames(["en"], { type: "region" }).of(code) || code; }
    catch { return code; }
  };
  const countryFlag = (code) =>
    /^[A-Za-z]{2}$/.test(code)
      ? code.toUpperCase().replace(/./g, c => String.fromCodePoint(127397 + c.charCodeAt(0))) + " "
      : "";
  const topCountries = countBy("country").map(([code, count]) => [countryFlag(code) + countryName(code), count]);
  const topOs = countBy("os").map(([os, count]) => [os || "Unknown", count]);
  // Hide the cards until there's real data (i.e. before the migration + first tracked visits)
  const hasVisitorInfo = rows.some(r => r.country || r.os);

  return (
    <>
      <h2 className="heading-editorial" style={{ fontSize: "1.4rem", marginBottom: "1.5rem" }}>Analytics (last 30 days)</h2>

      {totalViews === 0 ? (
        <p className="text-body">No visits recorded yet — numbers will appear here as customers browse the site.</p>
      ) : (
        <>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: "2rem" }}>
            <StatTile icon={Eye} value={totalViews} label="Page views" />
            <StatTile icon={Users} value={uniqueVisitors} label="Unique visitors" />
          </div>

          <div style={{
            background: "var(--color-bg)", border: "1px solid var(--color-surface-border)",
            borderRadius: 12, padding: "1.5rem", marginBottom: "2rem",
          }}>
            <h3 style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: "0.9rem", marginBottom: "1.25rem" }}>Views per day</h3>
            <DailyBars days={dailyData} />
          </div>

          <div style={{
            background: "var(--color-bg)", border: "1px solid var(--color-surface-border)",
            borderRadius: 12, padding: "1.5rem",
          }}>
            <h3 style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: "0.9rem", marginBottom: "1.25rem" }}>Top pages</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {topPages.map(([path, count]) => (
                <div key={path}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                    <span style={{ fontFamily: "var(--font-sans)", fontSize: "0.82rem", color: "var(--color-text)" }}>{friendlyPath(path)}</span>
                    <span style={{ fontFamily: "var(--font-sans)", fontSize: "0.82rem", color: "var(--color-text-muted)" }}>{count}</span>
                  </div>
                  <div style={{ height: 6, borderRadius: 999, background: "var(--color-bg-alt)", overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${(count / topMax) * 100}%`, background: "var(--color-accent)", borderRadius: 999 }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {hasVisitorInfo && (
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: "2rem" }}>
              <BreakdownCard title="Top countries" entries={topCountries} />
              <BreakdownCard title="Operating systems" entries={topOs} />
            </div>
          )}
        </>
      )}
    </>
  );
}
