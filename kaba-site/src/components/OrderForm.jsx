import { useState, useContext } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LanguageContext, T } from "../i18n";

const inputStyle = {
  width: "100%",
  background: "transparent",
  border: "none",
  borderBottom: "1px solid var(--color-surface-border)",
  padding: "16px 0",
  fontFamily: "var(--font-sans)",
  fontSize: "1rem",
  fontWeight: 300,
  color: "var(--color-text)",
  outline: "none",
  transition: "border-color 0.3s ease",
};

const labelStyle = {
  fontFamily: "var(--font-sans)",
  fontSize: "0.65rem",
  letterSpacing: "0.25em",
  textTransform: "uppercase",
  color: "var(--color-text-muted)",
  display: "block",
  marginBottom: "8px",
  marginTop: "2rem",
};

export default function OrderForm() {
  const { lang } = useContext(LanguageContext);
  const tx = T[lang].form;
  const [form, setForm] = useState({ name: "", email: "", phone: "", occasion: "", description: "", budget: "", size: "" });
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const focusGold = e => e.target.style.borderColor = "var(--color-gold)";
  const blurReset = e => e.target.style.borderColor = "var(--color-surface-border)";

  const stepVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } },
    exit: { opacity: 0, x: -20, transition: { duration: 0.3 } }
  };

  if (submitted) return (
    <section id="order" style={{ background: "var(--color-bg)", padding: "150px 0" }}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        style={{ maxWidth: "600px", margin: "0 auto", textAlign: "center", padding: "0 2rem" }}
      >
        <div style={{ width: "80px", height: "80px", border: "1px solid var(--color-gold)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 2rem", fontSize: "2rem", color: "var(--color-gold)" }}>✦</div>
        <h2 className="heading-editorial" style={{ fontSize: "clamp(2.5rem, 4vw, 3.5rem)", marginBottom: "1.5rem" }}>{tx.thanks}</h2>
        <p className="text-body" style={{ color: "var(--color-gold-light)" }}>{tx.thanksMsg}</p>
        <div style={{ margin: "4rem auto", width: "40px", height: "1px", background: "var(--color-gold)" }} />
        <p className="heading-editorial" style={{ fontStyle: "italic", fontSize: "1.25rem", color: "var(--color-gold-dim)" }}>@Kaba__Collection</p>
      </motion.div>
    </section>
  );

  return (
    <section id="order" style={{ background: "var(--color-bg)", padding: "150px 0" }}>
      <div style={{ maxWidth: "800px", margin: "0 auto", padding: "0 2rem" }}>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          style={{ textAlign: "center", marginBottom: "5rem" }}
        >
          <p className="subheading-tracked" style={{ marginBottom: "1.5rem" }}>{tx.label}</p>
          <h2 className="heading-editorial" style={{ fontSize: "clamp(2.5rem, 4vw, 4rem)", marginBottom: "1.5rem" }}>{tx.heading}</h2>
          <div style={{ width: "40px", height: "1px", background: "var(--color-gold)", margin: "0 auto" }} />
          <p className="text-body" style={{ color: "var(--color-gold-light)", marginTop: "2rem" }}>{tx.sub}</p>
        </motion.div>

        <div style={{ display: "flex", justifyContent: "center", gap: "1rem", marginBottom: "4rem" }}>
          {[1, 2, 3].map(n => (
            <div key={n} style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <motion.div 
                animate={{
                  borderColor: step >= n ? "var(--color-gold)" : "var(--color-surface-border)",
                  backgroundColor: step > n ? "var(--color-gold)" : "transparent",
                  color: step > n ? "var(--color-bg)" : step === n ? "var(--color-gold)" : "var(--color-text-muted)"
                }}
                style={{ width: "40px", height: "40px", borderRadius: "50%", border: "1px solid", fontFamily: "var(--font-sans)", fontSize: "0.85rem", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.3s" }}
              >
                {step > n ? "✓" : n}
              </motion.div>
              {n < 3 && <motion.div animate={{ backgroundColor: step > n ? "var(--color-gold)" : "var(--color-surface-border)" }} style={{ width: "40px", height: "1px" }} />}
            </div>
          ))}
        </div>

        <div style={{ position: "relative", minHeight: "400px" }}>
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div key="step1" variants={stepVariants} initial="hidden" animate="visible" exit="exit">
                <label style={labelStyle}>{tx.name}</label>
                <input style={inputStyle} value={form.name} onChange={e => update("name", e.target.value)} placeholder={tx.namePh} onFocus={focusGold} onBlur={blurReset} />
                <label style={labelStyle}>{tx.email}</label>
                <input style={inputStyle} value={form.email} onChange={e => update("email", e.target.value)} placeholder={tx.emailPh} onFocus={focusGold} onBlur={blurReset} />
                <label style={labelStyle}>{tx.phone}</label>
                <input style={inputStyle} value={form.phone} onChange={e => update("phone", e.target.value)} placeholder={tx.phonePh} onFocus={focusGold} onBlur={blurReset} />
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="step2" variants={stepVariants} initial="hidden" animate="visible" exit="exit">
                <label style={labelStyle}>{tx.occasion}</label>
                <select style={{ ...inputStyle, cursor: "pointer", appearance: "none", borderRadius: 0 }} value={form.occasion} onChange={e => update("occasion", e.target.value)} onFocus={focusGold} onBlur={blurReset}>
                  <option value="" style={{ background: "var(--color-bg)" }}>{tx.occasionPh}</option>
                  {tx.occasions.map(o => <option key={o} value={o} style={{ background: "var(--color-bg)" }}>{o}</option>)}
                </select>
                <label style={labelStyle}>{tx.size}</label>
                <input style={inputStyle} value={form.size} onChange={e => update("size", e.target.value)} placeholder={tx.sizePh} onFocus={focusGold} onBlur={blurReset} />
                <label style={labelStyle}>{tx.budget}</label>
                <select style={{ ...inputStyle, cursor: "pointer", appearance: "none", borderRadius: 0 }} value={form.budget} onChange={e => update("budget", e.target.value)} onFocus={focusGold} onBlur={blurReset}>
                  <option value="" style={{ background: "var(--color-bg)" }}>{tx.budgetPh}</option>
                  {tx.budgets.map(o => <option key={o} value={o} style={{ background: "var(--color-bg)" }}>{o}</option>)}
                </select>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div key="step3" variants={stepVariants} initial="hidden" animate="visible" exit="exit">
                <label style={labelStyle}>{tx.description}</label>
                <textarea style={{ ...inputStyle, padding: "16px", resize: "vertical", minHeight: "180px" }}
                  value={form.description} onChange={e => update("description", e.target.value)} placeholder={tx.descPh} onFocus={focusGold} onBlur={blurReset} />
                <p className="text-body" style={{ fontSize: "0.85rem", marginTop: "1rem" }}>
                  {tx.instaNotes} <span style={{ color: "var(--color-gold)" }}>@Kaba__Collection</span>
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", marginTop: "3rem" }}>
          {step > 1 ? (
            <button onClick={() => setStep(s => s - 1)} className="subheading-tracked" style={{ color: "var(--color-gold-light)", background: "transparent", border: "1px solid var(--color-surface-border)", padding: "16px 36px", cursor: "pointer", transition: "border-color 0.3s, color 0.3s" }}
              onMouseEnter={e => { e.target.style.borderColor = "var(--color-gold)"; e.target.style.color = "var(--color-gold)"; }} onMouseLeave={e => { e.target.style.borderColor = "var(--color-surface-border)"; e.target.style.color = "var(--color-gold-light)"; }}>{tx.back}</button>
          ) : <div />}
          {step < 3 ? (
            <button onClick={() => setStep(s => s + 1)} className="subheading-tracked" style={{ color: "var(--color-bg)", background: "var(--color-gold)", border: "1px solid var(--color-gold)", padding: "16px 44px", cursor: "pointer", transition: "background 0.3s, color 0.3s" }}
              onMouseEnter={e => { e.target.style.background = "transparent"; e.target.style.color = "var(--color-gold)"; }} onMouseLeave={e => { e.target.style.background = "var(--color-gold)"; e.target.style.color = "var(--color-bg)"; }}>{tx.continue}</button>
          ) : (
            <button onClick={() => setSubmitted(true)} className="subheading-tracked" style={{ color: "var(--color-bg)", background: "var(--color-gold)", border: "1px solid var(--color-gold)", padding: "16px 44px", cursor: "pointer", transition: "background 0.3s, color 0.3s" }}
              onMouseEnter={e => { e.target.style.background = "transparent"; e.target.style.color = "var(--color-gold)"; }} onMouseLeave={e => { e.target.style.background = "var(--color-gold)"; e.target.style.color = "var(--color-bg)"; }}>{tx.send}</button>
          )}
        </div>
      </div>
    </section>
  );
}
