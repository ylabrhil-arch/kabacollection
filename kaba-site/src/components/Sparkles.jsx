import { THEME as t } from "../theme";

const POS_X = [10, 25, 50, 70, 85, 95];
const POS_Y = [20, 65, 40, 80, 15, 55];
const DURATIONS = [3, 4, 3.5, 4.5, 3, 4];
const DELAYS = [0, 0.5, 1, 1.5, 2, 0.3];

export default function Sparkles() {
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
      {[...Array(6)].map((_, i) => (
        <div key={i} style={{
          position: "absolute",
          left: `${POS_X[i]}%`,
          top: `${POS_Y[i]}%`,
          width: 6, height: 6,
          background: t.gold,
          clipPath: "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)",
          opacity: 0.15,
          animation: `sparkle ${DURATIONS[i]}s ease-in-out infinite ${DELAYS[i]}s`,
        }} />
      ))}
      <style>{`@keyframes sparkle { 0%,100%{opacity:0.1;transform:scale(1)} 50%{opacity:0.3;transform:scale(1.3)} }`}</style>
    </div>
  );
}
