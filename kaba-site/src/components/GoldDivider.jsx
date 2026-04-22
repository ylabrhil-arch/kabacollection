export default function GoldDivider({ light = false }) {
  const c = light ? "rgba(240,228,208,0.5)" : "#C49A3C";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <div style={{ flex: 1, height: "1px", background: `linear-gradient(to right, transparent, ${c})` }} />
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
        <path d="M6 0L7.4 4.6L12 6L7.4 7.4L6 12L4.6 7.4L0 6L4.6 4.6L6 0Z" fill={c} />
      </svg>
      <div style={{ flex: 1, height: "1px", background: `linear-gradient(to left, transparent, ${c})` }} />
    </div>
  );
}
