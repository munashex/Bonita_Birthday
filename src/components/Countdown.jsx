import { AnimatePresence, motion } from "framer-motion";

function Tile({ value, label }) {
  const v = String(value).padStart(2, "0");
  return (
    <motion.div className="tile" whileHover={{ y: -4 }} transition={{ type: "spring", stiffness: 300, damping: 18 }}>
      <div className="tile-num" aria-label={`${value} ${label}`}>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={v}
            initial={{ y: "70%", opacity: 0, filter: "blur(5px)" }}
            animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
            exit={{ y: "-70%", opacity: 0, filter: "blur(5px)" }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
          >
            {v}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="tile-label">{label}</span>
    </motion.div>
  );
}

export default function Countdown({ remaining }) {
  const total = Math.max(0, Math.floor(remaining / 1000));
  const days = Math.floor(total / 86400);
  const hours = Math.floor((total % 86400) / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;

  return (
    <div className="countdown" role="timer">
      <Tile value={days} label="days" />
      <Tile value={hours} label="hours" />
      <Tile value={minutes} label="minutes" />
      <Tile value={seconds} label="seconds" />
    </div>
  );
}
