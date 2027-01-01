import { useContext, useEffect, useState } from "react";
import { Minus, Plus, X, ShoppingBag, Check } from "lucide-react";
import { LanguageContext, T } from "../i18n";
import { useCart } from "../cart";
import { useGoToSection, useRouter } from "../router";
import { supabase } from "../supabase";
import { mapRows, refreshProducts, useProducts } from "../products";

const priceValue = (str) => parseFloat(str) || 0;

/* The cart lives in the browser for weeks, so refresh each line from the live
   catalogue: current price, and whether it can still be ordered. */
function withLiveData(items, products) {
  return items.map((item) => {
    const product = products.find(p => p.slug === item.slug);
    if (!product) return { ...item, unavailable: true };
    const sizeGone = product.sizes.length > 0 && !product.sizes.includes(item.size);
    return {
      ...item,
      name: product.name,
      image: product.images[0] ?? item.image,
      price: product.price,
      unavailable: product.soldOut || sizeGone,
    };
  });
}

const cartTotal = (items) => items.reduce((sum, i) => sum + priceValue(i.price) * i.qty, 0);

const field = {
  width: "100%", padding: "13px 14px", borderRadius: "10px",
  border: "1px solid var(--color-surface-border)", background: "var(--color-bg)",
  fontFamily: "var(--font-sans)", fontSize: "0.9rem", color: "var(--color-text)",
  outline: "none",
};

const fieldLabel = {
  fontFamily: "var(--font-sans)", fontSize: "0.75rem", fontWeight: 500,
  color: "var(--color-text-muted)", display: "block", margin: "14px 0 6px",
};

export default function CartPage() {
  const { lang } = useContext(LanguageContext);
  const tx = T[lang].cart;
  const { items: storedItems, updateQty, removeItem, clearCart } = useCart();
  const { products, live } = useProducts(lang);
  const items = live ? withLiveData(storedItems, products) : storedItems;
  const hasUnavailable = items.some(i => i.unavailable);
  const { navigate } = useRouter();
  const goToSection = useGoToSection();

  const [showForm, setShowForm] = useState(false);
  const [customer, setCustomer] = useState({ name: "", phone: "", city: "", address: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const [doneMsg, setDoneMsg] = useState(null); // WhatsApp text captured at submit time

  // The catalogue may have been loaded long ago in this tab
  useEffect(() => { refreshProducts(); }, []);

  const subtotal = cartTotal(items);
  const set = (k) => (e) => setCustomer(c => ({ ...c, [k]: e.target.value }));

  const orderLines = () =>
    items.map(i => `• ${i.name} (${i.size}) x${i.qty} — ${priceValue(i.price) * i.qty} MAD`).join("\n");

  const checkoutMsg = (withCustomer) => {
    let msg = `${tx.checkoutMsgIntro}\n${orderLines()}\n\n${tx.total}: ${subtotal} MAD`;
    if (withCustomer) msg += `\n\n${tx.customerLine(customer)}`;
    return msg;
  };

  const waLink = `https://wa.me/212619228949?text=${encodeURIComponent(checkoutMsg(false))}`;

  // WhatsApp-only fallback path still records a bare order
  const recordBareOrder = () => {
    if (!supabase || items.length === 0) return;
    supabase.from("orders").insert({
      items: items.map(i => ({ slug: i.slug, name: i.name, size: i.size, qty: i.qty, price: priceValue(i.price) })),
      total: subtotal,
      lang,
    }).then(({ error }) => {
      if (error) console.warn("Order not recorded:", error.message);
    });
  };

  const submitOrder = async (e) => {
    e.preventDefault();
    if (hasUnavailable) return;
    setBusy(true); setError(null);

    // Last check before ordering: never record a price the customer hasn't seen
    const freshRows = await refreshProducts();
    if (freshRows) {
      const fresh = withLiveData(storedItems, mapRows(freshRows, lang));
      if (fresh.some(i => i.unavailable) || cartTotal(fresh) !== subtotal) {
        setBusy(false);
        setError(tx.cartChanged);
        return;
      }
    }

    const { error: insErr } = await supabase.from("orders").insert({
      items: items.map(i => ({ slug: i.slug, name: i.name, size: i.size, qty: i.qty, price: priceValue(i.price) })),
      total: subtotal,
      lang,
      customer_name: customer.name.trim(),
      customer_phone: customer.phone.trim(),
      customer_city: customer.city.trim(),
      customer_address: customer.address.trim(),
    });
    setBusy(false);
    if (insErr) { setError(tx.formError); return; }
    setDoneMsg(checkoutMsg(true));
    clearCart();
  };

  /* Thank-you state after a successful order */
  if (doneMsg) {
    return (
      <section style={{ padding: "100px 2rem", textAlign: "center", minHeight: "50vh" }}>
        <div style={{
          width: 72, height: 72, borderRadius: "50%", background: "var(--color-accent)",
          display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.5rem",
        }}>
          <Check size={32} color="var(--color-text)" />
        </div>
        <h1 className="heading-editorial" style={{ fontSize: "1.9rem", marginBottom: "0.75rem" }}>{tx.thanksTitle}</h1>
        <p className="text-body" style={{ maxWidth: 420, margin: "0 auto 2rem" }}>{tx.thanksSub}</p>
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
          <a
            href={`https://wa.me/212619228949?text=${encodeURIComponent(doneMsg)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pill btn-pill-solid"
          >
            {tx.confirmWhatsapp}
          </a>
          <a
            href="/new-arrivals"
            onClick={e => { e.preventDefault(); goToSection("new-arrivals"); }}
            className="btn-pill btn-pill-outline no-underline"
          >
            {tx.continueShopping}
          </a>
        </div>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section style={{ padding: "100px 2rem", textAlign: "center", minHeight: "50vh" }}>
        <ShoppingBag size={48} strokeWidth={1} color="var(--color-text-muted)" style={{ marginBottom: "1.5rem" }} />
        <h1 className="heading-editorial" style={{ fontSize: "1.75rem", marginBottom: "0.75rem" }}>{tx.empty}</h1>
        <p className="text-body" style={{ marginBottom: "2rem" }}>{tx.emptySub}</p>
        <a
          href="/new-arrivals"
          onClick={e => { e.preventDefault(); goToSection("new-arrivals"); }}
          className="btn-pill btn-pill-outline no-underline"
        >
          {tx.continueShopping}
        </a>
      </section>
    );
  }

  return (
    <div className="page-fade-in">
      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "3rem 2rem 90px" }}>
        <h1 className="heading-editorial" style={{ fontSize: "clamp(2rem, 3.5vw, 2.75rem)", marginBottom: "2.5rem" }}>{tx.title}</h1>

        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          {items.map(item => (
            <div key={`${item.slug}-${item.size}`} style={{ display: "grid", gridTemplateColumns: "88px 1fr", gap: "1.25rem", paddingBottom: "1.5rem", borderBottom: "1px solid var(--color-surface-border)" }}>
              <a
                href={`/product/${item.slug}`}
                onClick={e => { e.preventDefault(); navigate(`/product/${item.slug}`); }}
                className="img-container"
                style={{ width: 88, aspectRatio: "4 / 5", borderRadius: "10px", background: "var(--color-bg-alt)" }}
              >
                <img src={item.image} alt={item.name} loading="lazy" decoding="async" />
              </a>

              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem" }}>
                  <div>
                    <a
                      href={`/product/${item.slug}`}
                      onClick={e => { e.preventDefault(); navigate(`/product/${item.slug}`); }}
                      className="no-underline"
                      style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: "0.95rem", color: "var(--color-text)" }}
                    >
                      {item.name}
                    </a>
                    <div className="text-body" style={{ fontSize: "0.82rem", marginTop: 4 }}>{tx.size}: {item.size}</div>
                    {item.unavailable && (
                      <div style={{ fontFamily: "var(--font-sans)", fontSize: "0.82rem", fontWeight: 500, marginTop: 4, color: "#B3261E" }}>{tx.unavailable}</div>
                    )}
                  </div>
                  <button
                    onClick={() => removeItem(item.slug, item.size)}
                    aria-label={tx.remove}
                    style={{ background: "none", border: "none", cursor: "pointer", color: "var(--color-text-muted)", padding: 4, flexShrink: 0 }}
                  >
                    <X size={18} strokeWidth={1.5} />
                  </button>
                </div>

                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "0.9rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <button onClick={() => updateQty(item.slug, item.size, item.qty - 1)} className="cart-step-btn" aria-label="Decrease quantity"><Minus size={14} /></button>
                    <span style={{ fontFamily: "var(--font-sans)", fontSize: "0.9rem", minWidth: 18, textAlign: "center" }}>{item.qty}</span>
                    <button onClick={() => updateQty(item.slug, item.size, item.qty + 1)} className="cart-step-btn" aria-label="Increase quantity"><Plus size={14} /></button>
                  </div>
                  <div style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: "0.9rem", color: "var(--color-text)" }}>
                    {priceValue(item.price) * item.qty} MAD
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "2rem" }}>
          <button
            onClick={clearCart}
            style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "var(--font-sans)", fontSize: "0.85rem", color: "var(--color-text-muted)", textDecoration: "underline" }}
          >
            {tx.clearCart}
          </button>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontFamily: "var(--font-sans)", fontSize: "0.85rem", color: "var(--color-text-muted)" }}>{tx.subtotal}</div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.5rem", color: "var(--color-text)" }}>{subtotal} MAD</div>
          </div>
        </div>

        {hasUnavailable ? (
          <p role="alert" style={{ fontFamily: "var(--font-sans)", fontSize: "0.9rem", textAlign: "center", marginTop: "2rem", color: "#B3261E" }}>
            {tx.unavailableNote}
          </p>
        ) : supabase ? (
          <>
            {!showForm && (
              <button
                onClick={() => setShowForm(true)}
                className="btn-pill btn-pill-solid"
                style={{ marginTop: "2rem", width: "100%", justifyContent: "center", padding: "18px", cursor: "pointer" }}
              >
                {tx.placeOrder}
              </button>
            )}

            {showForm && (
              <form onSubmit={submitOrder} style={{
                marginTop: "2rem", background: "var(--color-bg-alt)",
                borderRadius: 14, padding: "1.5rem",
              }}>
                <h2 style={{ fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: "1.05rem" }}>{tx.formTitle}</h2>
                <p style={{
                  fontFamily: "var(--font-sans)", fontSize: "0.85rem", fontWeight: 500,
                  color: "var(--color-text)", background: "var(--color-accent)",
                  borderRadius: 999, padding: "8px 16px", display: "inline-block", marginTop: 10,
                }}>{tx.freeShipping}</p>
                <div className="cart-form-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 20px" }}>
                  <div>
                    <label style={fieldLabel}>{tx.formName} *</label>
                    <input style={field} value={customer.name} onChange={set("name")} placeholder={tx.formNamePh} required />
                  </div>
                  <div>
                    <label style={fieldLabel}>{tx.formPhone} *</label>
                    <input style={field} type="tel" value={customer.phone} onChange={set("phone")} placeholder={tx.formPhonePh} required />
                  </div>
                  <div>
                    <label style={fieldLabel}>{tx.formCity} *</label>
                    <input style={field} value={customer.city} onChange={set("city")} placeholder={tx.formCityPh} required />
                  </div>
                  <div>
                    <label style={fieldLabel}>{tx.formAddress} *</label>
                    <input style={field} value={customer.address} onChange={set("address")} placeholder={tx.formAddressPh} required />
                  </div>
                </div>
                {error && <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.82rem", color: "#B3261E", marginTop: 12 }}>{error}</p>}
                <button
                  type="submit"
                  disabled={busy}
                  className="btn-pill btn-pill-solid"
                  style={{ marginTop: 20, width: "100%", justifyContent: "center", padding: "16px", cursor: "pointer", opacity: busy ? 0.6 : 1 }}
                >
                  {busy ? tx.formSubmitting : tx.formSubmit}
                </button>
              </form>
            )}

            <p style={{ textAlign: "center", marginTop: "1.25rem" }}>
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={recordBareOrder}
                style={{ fontFamily: "var(--font-sans)", fontSize: "0.82rem", color: "var(--color-text-muted)", textDecorationColor: "var(--color-surface-border)" }}
              >
                {tx.orWhatsapp}
              </a>
            </p>
          </>
        ) : (
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pill btn-pill-solid"
            style={{ marginTop: "2rem", width: "100%", justifyContent: "center", padding: "18px" }}
          >
            {tx.checkout}
          </a>
        )}
        <p className="text-body" style={{ fontSize: "0.8rem", textAlign: "center", marginTop: "1rem" }}>{tx.checkoutNote}</p>
      </div>

      <style>{`
        .cart-step-btn {
          width: 30px; height: 30px; border-radius: 50%;
          border: 1px solid var(--color-surface-border);
          background: transparent; cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          color: var(--color-text);
          transition: border-color 0.2s ease;
        }
        .cart-step-btn:hover { border-color: var(--color-text); }
        @media (max-width: 640px) {
          .cart-form-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
