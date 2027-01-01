import { useState, useContext, useEffect } from "react";
import { ChevronRight, Sparkle, Minus, Plus, ShoppingBag, Check } from "lucide-react";
import { LanguageContext, T } from "../i18n";
import { useRouter } from "../router";
import { useCart } from "../cart";
import { refreshProducts, useProducts } from "../products";

const DEFAULT_SIZES = ["S", "M", "L", "XL"];

export default function ProductPage({ slug }) {
  const { lang } = useContext(LanguageContext);
  const { navigate } = useRouter();
  const { addItem, count } = useCart();
  const tx = T[lang].product;
  const { products: items, status } = useProducts(lang);
  const product = items.find(p => p.slug === slug);

  const [mainImg, setMainImg] = useState(0);
  const [size, setSize] = useState(null);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState("desc");
  const [showSizeWarning, setShowSizeWarning] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  // Reset state and scroll up when switching products
  useEffect(() => {
    setMainImg(0);
    setSize(null);
    setQty(1);
    setTab("desc");
    setShowSizeWarning(false);
    setJustAdded(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [slug]);

  // Not in the built-in list: wait for the live catalogue before deciding it doesn't exist
  if (!product && status === "idle") {
    return <div aria-busy="true" style={{ minHeight: "60vh" }} />;
  }

  if (!product && status === "failed") {
    return (
      <section style={{ padding: "120px 2rem", textAlign: "center" }}>
        <p className="text-body" role="alert" style={{ marginBottom: "2rem" }}>{tx.loadFailed}</p>
        <button type="button" onClick={refreshProducts} className="btn-pill btn-pill-outline" style={{ cursor: "pointer" }}>
          {tx.retry}
        </button>
      </section>
    );
  }

  if (!product) {
    return (
      <section style={{ padding: "120px 2rem", textAlign: "center" }}>
        <h1 className="heading-editorial" style={{ fontSize: "2rem", marginBottom: "2rem" }}>{tx.notFound}</h1>
        <a href="/" onClick={e => { e.preventDefault(); navigate("/"); }} className="btn-pill btn-pill-outline no-underline">
          {tx.backHome}
        </a>
      </section>
    );
  }

  const related = items.filter(p => p.slug !== slug);
  const availableSizes = product.sizes?.length ? product.sizes : DEFAULT_SIZES;

  // The Harmony copy only describes the Harmony abayas; other pieces use their own text
  const fallback = product.slug.startsWith("harmony-") ? tx.harmony : { longDesc: tx.longDesc };
  const longDesc = product.longDesc || fallback.longDesc;
  const specs = [
    [tx.specFabric, product.fabric || fallback.fabric],
    [tx.specDetails, product.details || fallback.details],
    tx.specMadeIn,
    [tx.specSizes, `${availableSizes.join(" · ")} · ${tx.customSize}`],
  ].filter(([, value]) => value);

  const handleAddToCart = () => {
    if (product.soldOut) return;
    if (!size) {
      setShowSizeWarning(true);
      return;
    }
    addItem({ slug: product.slug, name: product.name, image: product.images[0], price: product.price, size, qty });
    setJustAdded(true);
    setQty(1);
  };

  const crumbStyle = {
    fontFamily: "var(--font-sans)", fontSize: "0.85rem",
    color: "var(--color-text-muted)", textDecoration: "none",
  };

  return (
    <div className="page-fade-in">
      <div style={{ maxWidth: "1300px", margin: "0 auto", padding: "2rem 2rem 90px" }}>

        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap", marginBottom: "2.5rem" }}>
          <a href="/" onClick={e => { e.preventDefault(); navigate("/"); }} style={crumbStyle}>{tx.breadcrumbHome}</a>
          <ChevronRight size={14} color="var(--color-text-muted)" />
          <a href="/new-arrivals" onClick={e => { e.preventDefault(); navigate("/"); requestAnimationFrame(() => requestAnimationFrame(() => document.getElementById("new-arrivals")?.scrollIntoView())); }} style={crumbStyle}>{tx.breadcrumbShop}</a>
          <ChevronRight size={14} color="var(--color-text-muted)" />
          <span style={{ ...crumbStyle, color: "var(--color-text)", fontWeight: 500 }}>{product.name}</span>
        </nav>

        <div className="pp-grid" style={{ display: "grid", gridTemplateColumns: "1.15fr 1fr", gap: "4rem", alignItems: "start" }}>

          {/* Images */}
          <div>
            <div className="img-container" style={{ aspectRatio: "4 / 5", borderRadius: "14px", background: "var(--color-bg-alt)" }}>
              <img src={product.images[mainImg]} alt={product.name} fetchPriority="high" style={{ objectPosition: "50% 20%" }} />
            </div>
            <div style={{ display: "flex", gap: "12px", marginTop: "14px", flexWrap: "wrap" }}>
              {product.images.map((src, i) => (
                <button
                  key={src}
                  onClick={() => setMainImg(i)}
                  aria-label={`${product.name} — photo ${i + 1}`}
                  style={{
                    width: "84px", aspectRatio: "4 / 5", borderRadius: "10px", overflow: "hidden",
                    padding: 0, cursor: "pointer", background: "var(--color-bg-alt)",
                    border: i === mainImg ? "2px solid var(--color-text)" : "2px solid var(--color-surface-border)",
                    transition: "border-color 0.2s ease",
                  }}
                >
                  <img src={src} alt="" loading="lazy" decoding="async" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                </button>
              ))}
            </div>
          </div>

          {/* Details */}
          <div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", marginBottom: "1.25rem" }}>
              <span className="pill-tag">{product.tag}</span>
              {product.soldOut && (
                <span className="pill-tag" style={{ background: "var(--color-text)", color: "var(--color-bg)" }}>
                  {tx.soldOut}
                </span>
              )}
            </div>
            <h1 className="heading-editorial" style={{ fontSize: "clamp(1.9rem, 3vw, 2.75rem)", margin: "0.75rem 0 1.25rem" }}>
              {product.name}
            </h1>
            <p style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.6rem", color: "var(--color-text)" }}>
              {product.price}
            </p>

            <div style={{ height: 1, background: "var(--color-surface-border)", margin: "1.75rem 0" }} />

            {product.soldOut ? (
              <>
                <p className="text-body" style={{ fontSize: "0.9rem", marginBottom: "1.5rem" }}>{tx.soldOutNote}</p>
                <div style={{ display: "flex", alignItems: "center", gap: "1.25rem", flexWrap: "wrap" }}>
                  <button
                    type="button"
                    disabled
                    className="btn-pill"
                    style={{
                      padding: "16px 40px",
                      border: "1.5px solid var(--color-surface-border)",
                      background: "var(--color-bg-alt)",
                      color: "var(--color-text-muted)",
                      cursor: "not-allowed",
                    }}
                  >
                    {tx.soldOut}
                  </button>
                  <a
                    href={`https://wa.me/212619228949?text=${encodeURIComponent(`${product.name} — ${tx.soldOut}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-pill btn-pill-outline no-underline"
                    style={{ padding: "16px 32px" }}
                  >
                    {tx.soldOutCta}
                  </a>
                </div>
              </>
            ) : (
            <>
            {/* Size */}
            <p style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: "0.95rem", marginBottom: "0.9rem" }}>{tx.size}</p>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              {availableSizes.map(s => (
                <button
                  key={s}
                  onClick={() => { setSize(s === size ? null : s); setShowSizeWarning(false); }}
                  style={{
                    minWidth: "48px", height: "48px", padding: "0 14px", borderRadius: "999px",
                    fontFamily: "var(--font-sans)", fontSize: "0.85rem", cursor: "pointer",
                    border: s === size ? "1.5px solid var(--color-text)" : "1.5px solid var(--color-surface-border)",
                    background: s === size ? "var(--color-accent)" : "transparent",
                    color: "var(--color-text)",
                    transition: "all 0.2s ease",
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
            {showSizeWarning ? (
              <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.82rem", marginTop: "0.9rem", color: "#B3261E" }}>{tx.selectSize}</p>
            ) : (
              <p className="text-body" style={{ fontSize: "0.82rem", marginTop: "0.9rem" }}>{tx.sizeNote}</p>
            )}

            {/* Quantity */}
            <p style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: "0.95rem", margin: "1.5rem 0 0.9rem" }}>{tx.quantity}</p>
            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
              <button onClick={() => setQty(q => Math.max(1, q - 1))} className="pp-step-btn" aria-label="Decrease quantity"><Minus size={15} /></button>
              <span style={{ fontFamily: "var(--font-sans)", fontSize: "1rem", minWidth: 20, textAlign: "center" }}>{qty}</span>
              <button onClick={() => setQty(q => q + 1)} className="pp-step-btn" aria-label="Increase quantity"><Plus size={15} /></button>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "1.25rem", marginTop: "1.75rem", flexWrap: "wrap" }}>
              <button
                onClick={handleAddToCart}
                className="btn-pill btn-pill-solid"
                style={{ padding: "16px 40px", border: "1.5px solid var(--color-text)", cursor: "pointer" }}
              >
                <ShoppingBag size={18} strokeWidth={1.75} />
                {tx.addToCart}
              </button>
              {justAdded && (
                <a
                  href="/cart"
                  onClick={e => { e.preventDefault(); navigate("/cart"); }}
                  className="no-underline"
                  style={{ display: "flex", alignItems: "center", gap: "6px", fontFamily: "var(--font-sans)", fontSize: "0.85rem", color: "var(--color-text)" }}
                >
                  <Check size={16} color="var(--color-accent-dim)" /> {tx.added} — {tx.viewCart} ({count})
                </a>
              )}
            </div>
            </>
            )}

            <div style={{ height: 1, background: "var(--color-surface-border)", margin: "1.75rem 0" }} />

            {/* Good to know */}
            <p style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: "0.95rem", marginBottom: "1.1rem" }}>{tx.goodToKnow}</p>
            {tx.info.map(row => (
              <div key={row.title} style={{ display: "flex", gap: "0.9rem", alignItems: "flex-start", marginBottom: "1.1rem" }}>
                <Sparkle size={20} strokeWidth={1.5} color="var(--color-accent-dim)" style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <div style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: "0.9rem" }}>{row.title}</div>
                  <div className="text-body" style={{ fontSize: "0.82rem" }}>{row.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div style={{ marginTop: "4.5rem" }}>
          <div style={{ display: "flex", background: "var(--color-bg-alt)", borderRadius: "10px", overflow: "hidden" }}>
            {[["desc", tx.tabDesc], ["specs", tx.tabSpecs]].map(([key, label]) => (
              <button
                key={key}
                onClick={() => setTab(key)}
                style={{
                  flex: 1, padding: "16px", cursor: "pointer", border: "none",
                  fontFamily: "var(--font-sans)", fontSize: "0.9rem",
                  fontWeight: tab === key ? 500 : 400,
                  background: tab === key ? "var(--color-accent)" : "transparent",
                  color: "var(--color-text)",
                  transition: "background 0.25s ease",
                }}
              >
                {label}
              </button>
            ))}
          </div>
          <div style={{ padding: "2rem 0.5rem", maxWidth: "900px" }}>
            {tab === "desc" ? (
              <p className="text-body" style={{ fontSize: "0.95rem" }}>
                {product.desc} {longDesc}
              </p>
            ) : (
              <table style={{ borderCollapse: "collapse", width: "100%", maxWidth: "560px" }}>
                <tbody>
                  {specs.map(([k, v]) => (
                    <tr key={k} style={{ borderBottom: "1px solid var(--color-surface-border)" }}>
                      <td style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: "0.88rem", padding: "12px 24px 12px 0", whiteSpace: "nowrap" }}>{k}</td>
                      <td className="text-body" style={{ fontSize: "0.88rem", padding: "12px 0" }}>
                        {v}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* Related products */}
        <div style={{ marginTop: "3.5rem" }}>
          <h2 className="heading-editorial" style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", textAlign: "center", marginBottom: "2.5rem" }}>
            {tx.related}
          </h2>
          <div className="pp-related-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "2rem" }}>
            {related.map(item => (
              <a
                key={item.slug}
                href={`/product/${item.slug}`}
                onClick={e => { e.preventDefault(); navigate(`/product/${item.slug}`); }}
                className="no-underline"
              >
                <div className="img-container" style={{ aspectRatio: "3 / 4", borderRadius: "14px", background: "var(--color-bg-alt)" }}>
                  <img src={item.images[0]} alt={item.name} loading="lazy" decoding="async" />
                </div>
                <div style={{ padding: "1rem 0.25rem 0" }}>
                  <div style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: "0.95rem", color: "var(--color-text)" }}>{item.name}</div>
                  <div className="text-body" style={{ fontSize: "0.85rem", marginTop: 2 }}>{item.price}</div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .pp-step-btn {
          width: 34px; height: 34px; border-radius: 50%;
          border: 1px solid var(--color-surface-border);
          background: transparent; cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          color: var(--color-text);
          transition: border-color 0.2s ease;
        }
        .pp-step-btn:hover { border-color: var(--color-text); }
        @media (max-width: 900px) {
          .pp-grid { grid-template-columns: 1fr !important; gap: 2.5rem !important; }
          .pp-related-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
