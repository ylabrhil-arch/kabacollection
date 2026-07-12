import { useEffect, useState } from "react";
import { Trash2, Plus, LogOut, Package, ClipboardList, Loader2 } from "lucide-react";
import { supabase } from "../supabase";
import { invalidateProductsCache } from "../products";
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

const EMPTY_FORM = { name_en: "", name_fr: "", desc_en: "", desc_fr: "", tag_en: "", tag_fr: "", price: "" };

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
        {[["products", "Products", Package], ["orders", "Orders", ClipboardList]].map(([key, name, Icon]) => (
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
      {tab === "products" ? <Products /> : <Orders />}
    </>
  );
}

/* ================= PRODUCTS ================= */

function Products() {
  const [rows, setRows] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState(null);

  const load = () => {
    supabase.from("products").select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true })
      .then(({ data, error }) => error ? setError(error.message) : setRows(data));
  };
  useEffect(load, []);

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
        <button onClick={() => setShowForm(s => !s)} className="btn-pill btn-pill-solid" style={{ cursor: "pointer", padding: "10px 22px", fontSize: "0.85rem" }}>
          <Plus size={15} /> {showForm ? "Close" : "Add Product"}
        </button>
      </div>

      {showForm && <AddProductForm onSaved={() => { setShowForm(false); invalidateProductsCache(); load(); }} />}

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {rows.map(row => (
          <div key={row.id} style={{
            display: "grid", gridTemplateColumns: "56px 1fr auto auto", gap: 16, alignItems: "center",
            background: "var(--color-bg)", border: "1px solid var(--color-surface-border)", borderRadius: 12, padding: "10px 14px",
          }}>
            <div style={{ width: 56, height: 70, borderRadius: 8, overflow: "hidden", background: "var(--color-bg-alt)" }}>
              {row.images?.[0] && <img src={row.images[0]} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />}
            </div>
            <div>
              <div style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: "0.9rem" }}>{row.name_en}</div>
              <div style={{ fontFamily: "var(--font-sans)", fontSize: "0.8rem", color: "var(--color-text-muted)" }}>{row.name_fr} · {row.images?.length ?? 0} photo(s)</div>
            </div>
            <div style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: "0.9rem" }}>{Number(row.price)} MAD</div>
            <button onClick={() => remove(row)} aria-label="Delete" style={{ background: "none", border: "none", cursor: "pointer", color: "#B3261E", padding: 8 }}>
              <Trash2 size={18} strokeWidth={1.5} />
            </button>
          </div>
        ))}
        {rows.length === 0 && <p className="text-body">No products yet — add your first one.</p>}
      </div>
    </>
  );
}

function AddProductForm({ onSaved }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [files, setFiles] = useState([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (files.length === 0) { setError("Please add at least one photo."); return; }
    setBusy(true); setError(null);
    try {
      const slug = slugify(form.name_en) || `product-${Date.now()}`;
      const images = [];
      for (const [i, file] of files.entries()) {
        const ext = (file.name.split(".").pop() || "jpg").toLowerCase();
        const path = `${slug}/${Date.now()}-${i}.${ext}`;
        const { error: upErr } = await supabase.storage.from("product-images").upload(path, file, { upsert: false });
        if (upErr) throw upErr;
        const { data } = supabase.storage.from("product-images").getPublicUrl(path);
        images.push(data.publicUrl);
      }
      const { error: insErr } = await supabase.from("products").insert({
        slug,
        name_en: form.name_en, name_fr: form.name_fr || form.name_en,
        desc_en: form.desc_en, desc_fr: form.desc_fr || form.desc_en,
        tag_en: form.tag_en, tag_fr: form.tag_fr || form.tag_en,
        price: Number(form.price) || 0,
        images,
        sort_order: 99,
      });
      if (insErr) throw insErr;
      setForm(EMPTY_FORM); setFiles([]);
      onSaved();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} style={{
      background: "var(--color-bg)", border: "1px solid var(--color-surface-border)",
      borderRadius: 12, padding: "1.5rem", marginBottom: "2rem",
    }}>
      <div className="admin-form-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 20px" }}>
        <div><label style={label}>Name (English) *</label><input style={field} value={form.name_en} onChange={set("name_en")} required placeholder="Abaya Harmony — Black" /></div>
        <div><label style={label}>Name (French)</label><input style={field} value={form.name_fr} onChange={set("name_fr")} placeholder="Abaya Harmony en Noir" /></div>
        <div><label style={label}>Description (English)</label><input style={field} value={form.desc_en} onChange={set("desc_en")} placeholder="Satin-finish abaya…" /></div>
        <div><label style={label}>Description (French)</label><input style={field} value={form.desc_fr} onChange={set("desc_fr")} placeholder="Abaya satinée…" /></div>
        <div><label style={label}>Color tag (English)</label><input style={field} value={form.tag_en} onChange={set("tag_en")} placeholder="Black" /></div>
        <div><label style={label}>Color tag (French)</label><input style={field} value={form.tag_fr} onChange={set("tag_fr")} placeholder="Noir" /></div>
        <div><label style={label}>Price (MAD) *</label><input style={field} type="number" min="0" value={form.price} onChange={set("price")} required placeholder="350" /></div>
        <div>
          <label style={label}>Photos * (first photo = cover)</label>
          <input style={{ ...field, padding: "9px 14px" }} type="file" accept="image/*" multiple onChange={e => setFiles([...e.target.files])} />
        </div>
      </div>
      {files.length > 0 && (
        <div style={{ display: "flex", gap: 8, marginTop: 14, flexWrap: "wrap" }}>
          {files.map((f, i) => (
            <img key={i} src={URL.createObjectURL(f)} alt="" style={{ width: 52, height: 66, objectFit: "cover", borderRadius: 8, border: "1px solid var(--color-surface-border)" }} />
          ))}
        </div>
      )}
      {error && <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.8rem", color: "#B3261E", marginTop: 12 }}>{error}</p>}
      <button type="submit" disabled={busy} className="btn-pill btn-pill-solid" style={{ marginTop: 20, cursor: "pointer", opacity: busy ? 0.6 : 1 }}>
        {busy ? "Saving…" : "Save Product"}
      </button>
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
