import { useMemo } from "react";
import { motion } from "framer-motion";

const COLORS = ["#ff2fa0", "#ffe03d", "#b9a6ff", "#ffd6ec", "#ff7ac8", "#ffc400"];
const rand = (min, max) => Math.random() * (max - min) + min;

// Each ribbon: CSS handles the long fall (with negative delays so the screen
// is already full on load), Framer Motion handles the sway, twirl and flutter.
export default function Ribbons({ count = 22 }) {
  const items = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const h = rand(120, 240);
        return {
          id: i,
          left: rand(0, 100),
          height: h,
          width: h * 0.28,
          color: COLORS[i % COLORS.length],
          fall: rand(11, 22),
          delay: -rand(0, 22),
          sway: rand(18, 46),
          swayDur: rand(2.6, 5),
          twirl: rand(1.6, 3.2),
          tilt: rand(-30, 30),
          opacity: rand(0.55, 0.95),
        };
      }),
    [count]
  );

  return (
    <div className="ribbons" aria-hidden="true">
      {items.map((r) => (
        <div
          key={r.id}
          className="ribbon-fall"
          style={{ left: `${r.left}%`, "--d": `${r.fall}s`, "--delay": `${r.delay}s` }}
        >
          <motion.svg
            width={r.width}
            height={r.height}
            viewBox="0 0 40 140"
            style={{ opacity: r.opacity, overflow: "visible" }}
            initial={{ rotate: r.tilt }}
            animate={{
              x: [-r.sway, r.sway, -r.sway],
              rotate: [r.tilt - 14, r.tilt + 14, r.tilt - 14],
              scaleX: [1, 0.25, 1, -0.25, 1],
            }}
            transition={{
              x: { duration: r.swayDur, repeat: Infinity, ease: "easeInOut" },
              rotate: { duration: r.swayDur * 1.2, repeat: Infinity, ease: "easeInOut" },
              scaleX: { duration: r.twirl, repeat: Infinity, ease: "easeInOut" },
            }}
          >
            <path
              d="M20 2 C 38 22, 2 42, 20 62 S 38 102, 20 138"
              fill="none"
              stroke={r.color}
              strokeWidth="9"
              strokeLinecap="round"
            />
            <path
              d="M20 2 C 38 22, 2 42, 20 62 S 38 102, 20 138"
              fill="none"
              stroke="rgba(255,255,255,0.35)"
              strokeWidth="2"
              strokeLinecap="round"
              transform="translate(-2 0)"
            />
          </motion.svg>
        </div>
      ))}
    </div>
  );
}
