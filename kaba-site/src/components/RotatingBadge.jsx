import { motion } from "framer-motion";
import { Sparkle } from "lucide-react";

export default function RotatingBadge({ text, size = 170 }) {
  const pathId = "rotating-badge-path";

  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <div style={{
        position: "absolute", inset: 0, borderRadius: "50%",
        background: "var(--color-bg)", border: "1px solid var(--color-surface-border)",
      }} />
      <motion.svg
        viewBox="0 0 200 200"
        width={size}
        height={size}
        style={{ position: "relative" }}
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 16, ease: "linear" }}
      >
        <defs>
          <path id={pathId} d="M 100,100 m -78,0 a 78,78 0 1,1 156,0 a 78,78 0 1,1 -156,0" />
        </defs>
        <text fontSize="11" letterSpacing="3" fill="var(--color-text)" fontFamily="Jost, sans-serif">
          <textPath href={`#${pathId}`} startOffset="0%">{text}</textPath>
        </text>
      </motion.svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Sparkle size={22} fill="var(--color-accent)" color="var(--color-accent)" />
      </div>
    </div>
  );
}
