import { useContext } from "react";
import { motion } from "framer-motion";
import { Minus, Plus, X, ShoppingBag } from "lucide-react";
import { LanguageContext, T } from "../i18n";
import { useCart } from "../cart";
import { useGoToSection, useRouter } from "../router";
import { supabase } from "../supabase";

const priceValue = (str) => parseInt(String(str).replace(/[^\d]/g, ""), 10) || 0;

export default function CartPage() {
  const { lang } = useContext(LanguageContext);
  const tx = T[lang].cart;
  const { items, updateQty, removeItem, clearCart } = useCart();
  const { navigate } = useRouter();
  const goToSection = useGoToSection();

  const subtotal = items.reduce((sum, i) => sum + priceValue(i.price) * i.qty, 0);

  const checkoutMsg = () => {
    const lines = items.map(i => `• ${i.name} (${i.size}) x${i.qty} — ${priceValue(i.price) * i.qty} MAD`);
    return `${tx.checkoutMsgIntro}\n${lines.join("\n")}\n\n${tx.total}: ${subtotal} MAD`;
  };

  const waLink = `https://wa.me/212619228949?text=${encodeURIComponent(checkoutMsg())}`;

  // Save the order for the shop's admin panel; never blocks the WhatsApp checkout
  const recordOrder = () => {
    if (!supabase || items.length === 0) return;
    supabase.from("orders").insert({
      items: items.map(i => ({ slug: i.slug, name: i.name, size: i.size, qty: i.qty, price: priceValue(i.price) })),
      total: subtotal,
      lang,
    }).then(({ error }) => {
      if (error) console.warn("Order not recorded:", error.message);
    });
  };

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
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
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
                <img src={item.image} alt={item.name} />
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

        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          onClick={recordOrder}
          className="btn-pill btn-pill-solid"
          style={{ marginTop: "2rem", width: "100%", justifyContent: "center", padding: "18px" }}
        >
          {tx.checkout}
        </a>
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
      `}</style>
    </motion.div>
  );
}
