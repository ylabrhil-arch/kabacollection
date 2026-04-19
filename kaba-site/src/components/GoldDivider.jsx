import { THEME as t } from "../theme";

export default function GoldDivider() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16, margin: "0 auto", width: "fit-content" }}>
      <div style={{ width: 40, height: 1, background: t.gold, opacity: 0.5 }} />
      <div style={{ width: 6, height: 6, background: t.gold, transform: "rotate(45deg)", opacity: 0.8 }} />
      <div style={{ width: 40, height: 1, background: t.gold, opacity: 0.5 }} />
    </div>
  );
}
