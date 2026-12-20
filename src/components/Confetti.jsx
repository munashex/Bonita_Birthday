import { useMemo } from "react";
import { motion } from "framer-motion";

const COLORS = ["#ff2fa0", "#ffe03d", "#b9a6ff", "#ffd6ec", "#ff7ac8", "#ffffff"];

export default function Confetti({ count = 80, spread = 260 }) {
  const bits = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const angle = Math.random() * Math.PI - Math.PI; // upper half burst
        const dist = spread * (0.4 + Math.random() * 0.9);
        return {
          id: i,
          dx: Math.cos(angle) * dist,
          dy: Math.sin(angle) * dist,
          fall: 260 + Math.random() * 260,
          rot: (Math.random() - 0.5) * 900,
          w: 6 + Math.random() * 8,
          h: 8 + Math.random() * 12,
          color: COLORS[i % COLORS.length],
          round: Math.random() > 0.65,
          dur: 1.8 + Math.random() * 1.4,
        };
      }),
    [count, spread]
  );

  return (
    <div className="confetti" aria-hidden="true">
      {bits.map((b) => (
        <motion.i
          key={b.id}
          style={{ width: b.w, height: b.h, background: b.color, borderRadius: b.round ? "50%" : 2 }}
          initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
          animate={{
            x: [0, b.dx, b.dx * 1.15],
            y: [0, b.dy, b.dy + b.fall],
            opacity: [1, 1, 0],
            rotate: b.rot,
          }}
          transition={{ duration: b.dur, ease: "easeOut", times: [0, 0.4, 1] }}
        />
      ))}
    </div>
  );
}
