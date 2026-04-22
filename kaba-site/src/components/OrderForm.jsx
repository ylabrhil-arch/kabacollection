import { useState, useContext } from "react";
import { THEME as t } from "../theme";
import { LanguageContext, T } from "../i18n";
import GoldDivider from "./GoldDivider";
import { useScrollReveal } from "../hooks/useScrollReveal";

const inputStyle = {
  width: "100%",
  background: "transparent",
  border: "none",
  borderBottom: `1px solid ${t.surfaceBorder}`,
  padding: "12px 0",
  fontFamily: "Jost",
  fontSize: 15,
  fontWeight: 300,
  color: "#F5EDE0",
  outline: "none",
  transition: "border-color 0.2s",
};

const labelStyle = {
  fontFamily: "Jost",
  fontSize: 11,
  letterSpacing: "0.2em",
  textTransform: "uppercase",
  color: t.textMuted,
  display: "block",
  marginBottom: 8,
  marginTop: 32,
};

export default function OrderForm() {
  const { lang } = useContext(LanguageContext);
  const tx = T[lang].form;
  const [form, setForm] = useState({ name: "", email: "", phone: "", occasion: "", description: "", budget: "", size: "" });
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const [formRef, formVisible] = useScrollReveal();
  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const focusGold = e => e.target.style.borderColor = t.gold;
  const blurReset = e => e.target.style.borderColor = t.surfaceBorder;

  if (submitted) return (
    <section id="order" style={{ background: t.bgDark, padding: "120px 48px" }}>
      <div style={{ maxWidth: 600, margin: "0 auto", textAlign: "center" }}>
        <div style={{ width: 64, height: 64, border: `1px solid ${t.gold}`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 32px", fontSize: 28, color: t.gold }}>✦</div>
        <h2 style={{ fontFamily: "Cormorant Garamond", fontSize: 48, fontWeight: 300, color: "#F5EDE0", marginBottom: 16 }}>{tx.thanks}</h2>
        <p style={{ fontFamily: "Jost", fontSize: 15, fontWeight: 300, color: "#C4A882", lineHeight: 1.8 }}>{tx.thanksMsg}</p>
        <div style={{ marginTop: 48 }}><GoldDivider /></div>
        <p style={{ fontFamily: "Cormorant Garamond", fontStyle: "italic", fontSize: 20, color: "#C9A84C", marginTop: 32 }}>@Kaba__Collection</p>
      </div>
    </section>
  );

  return (
    <section id="order" style={{ background: t.bgDark, padding: "120px 48px" }}>
      <div ref={formRef} className={`reveal from-up${formVisible ? " visible" : ""}`} style={{ maxWidth: 800, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <p style={{ fontFamily: "Jost", fontSize: 11, letterSpacing: "0.4em", textTransform: "uppercase", color: t.gold, marginBottom: 20 }}>{tx.label}</p>
          <h2 style={{ fontFamily: "Cormorant Garamond", fontSize: "clamp(36px, 4vw, 56px)", fontWeight: 300, color: "#F5EDE0", marginBottom: 16 }}>{tx.heading}</h2>
          <GoldDivider />
          <p style={{ fontFamily: "Jost", fontSize: 14, fontWeight: 300, color: "#C4A882", marginTop: 24, lineHeight: 1.8 }}>{tx.sub}</p>
        </div>

        <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 56 }}>
          {[1, 2, 3].map(n => (
            <div key={n} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 32, height: 32, border: `1px solid ${step >= n ? t.gold : "#ffffff20"}`, background: step > n ? t.gold : "transparent", color: step > n ? "#1A110C" : step === n ? t.gold : "#ffffff30", fontFamily: "Jost", fontSize: 12, display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.3s" }}>{step > n ? "✓" : n}</div>
              {n < 3 && <div style={{ width: 40, height: 1, background: step > n ? t.gold : "#ffffff15" }} />}
            </div>
          ))}
        </div>

        {step === 1 && (
          <div>
            <label style={labelStyle}>{tx.name}</label>
            <input style={inputStyle} value={form.name} onChange={e => update("name", e.target.value)} placeholder={tx.namePh} onFocus={focusGold} onBlur={blurReset} />
            <label style={labelStyle}>{tx.email}</label>
            <input style={inputStyle} value={form.email} onChange={e => update("email", e.target.value)} placeholder={tx.emailPh} onFocus={focusGold} onBlur={blurReset} />
            <label style={labelStyle}>{tx.phone}</label>
            <input style={inputStyle} value={form.phone} onChange={e => update("phone", e.target.value)} placeholder={tx.phonePh} onFocus={focusGold} onBlur={blurReset} />
          </div>
        )}

        {step === 2 && (
          <div>
            <label style={labelStyle}>{tx.occasion}</label>
            <select style={{ ...inputStyle, cursor: "pointer", background: "transparent" }} value={form.occasion} onChange={e => update("occasion", e.target.value)} onFocus={focusGold} onBlur={blurReset}>
              <option value="" style={{ background: "#2A1E17" }}>{tx.occasionPh}</option>
              {tx.occasions.map(o => <option key={o} value={o} style={{ background: "#2A1E17" }}>{o}</option>)}
            </select>
            <label style={labelStyle}>{tx.size}</label>
            <input style={inputStyle} value={form.size} onChange={e => update("size", e.target.value)} placeholder={tx.sizePh} onFocus={focusGold} onBlur={blurReset} />
            <label style={labelStyle}>{tx.budget}</label>
            <select style={{ ...inputStyle, cursor: "pointer", background: "transparent" }} value={form.budget} onChange={e => update("budget", e.target.value)} onFocus={focusGold} onBlur={blurReset}>
              <option value="" style={{ background: "#2A1E17" }}>{tx.budgetPh}</option>
              {tx.budgets.map(o => <option key={o} value={o} style={{ background: "#2A1E17" }}>{o}</option>)}
            </select>
          </div>
        )}

        {step === 3 && (
          <div>
            <label style={labelStyle}>{tx.description}</label>
            <textarea style={{ ...inputStyle, borderBottom: "none", border: `1px solid ${t.surfaceBorder}`, padding: "16px", resize: "vertical", minHeight: 160 }}
              value={form.description} onChange={e => update("description", e.target.value)} placeholder={tx.descPh} onFocus={focusGold} onBlur={blurReset} />
            <p style={{ fontFamily: "Jost", fontSize: 12, color: "#ffffff30", marginTop: 16, lineHeight: 1.7 }}>
              {tx.instaNotes} <span style={{ color: t.gold }}>@Kaba__Collection</span>
            </p>
          </div>
        )}

        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 48 }}>
          {step > 1 ? (
            <button onClick={() => setStep(s => s - 1)} style={{ fontFamily: "Jost", fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase", color: "#C4A882", background: "transparent", border: "1px solid #ffffff20", padding: "14px 32px", cursor: "pointer", transition: "border-color 0.2s" }}
              onMouseEnter={e => e.target.style.borderColor = t.gold} onMouseLeave={e => e.target.style.borderColor = "#ffffff20"}>{tx.back}</button>
          ) : <div />}
          {step < 3 ? (
            <button onClick={() => setStep(s => s + 1)} style={{ fontFamily: "Jost", fontSize: 12, letterSpacing: "0.25em", textTransform: "uppercase", color: "#1A110C", background: t.gold, padding: "14px 40px", cursor: "pointer", border: "none", transition: "opacity 0.2s" }}
              onMouseEnter={e => e.target.style.opacity = "0.85"} onMouseLeave={e => e.target.style.opacity = "1"}>{tx.continue}</button>
          ) : (
            <button onClick={() => setSubmitted(true)} style={{ fontFamily: "Jost", fontSize: 12, letterSpacing: "0.25em", textTransform: "uppercase", color: "#1A110C", background: t.gold, padding: "14px 40px", cursor: "pointer", border: "none", transition: "opacity 0.2s" }}
              onMouseEnter={e => e.target.style.opacity = "0.85"} onMouseLeave={e => e.target.style.opacity = "1"}>{tx.send}</button>
          )}
        </div>
      </div>
    </section>
  );
}
