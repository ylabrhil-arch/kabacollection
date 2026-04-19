import { THEME as t } from "../theme";

export default function Logo({ size = 1 }) {
  return (
    <div style={{ lineHeight: 1, userSelect: "none" }}>
      <div style={{
        fontFamily: "Cormorant Garamond, serif",
        fontSize: `${28 * size}px`,
        fontWeight: 600,
        color: t.gold,
        letterSpacing: "0.12em",
        lineHeight: 1,
      }}>KABA</div>
      <div style={{
        fontFamily: "Jost, sans-serif",
        fontSize: `${9 * size}px`,
        fontWeight: 300,
        color: t.textLight,
        letterSpacing: "0.35em",
        textTransform: "uppercase",
        marginTop: 1,
      }}>Collection</div>
    </div>
  );
}
