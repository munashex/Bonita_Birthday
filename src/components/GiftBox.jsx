import { useRef, useState } from "react";
import { AnimatePresence, motion, useAnimationControls } from "framer-motion";
import { Gift, Lock, PartyPopper, Heart } from "lucide-react";
import Confetti from "./Confetti.jsx";
import { CONFIG } from "../config.js";

export default function GiftBox({ isBirthday, target }) {
  const [opened, setOpened] = useState(false);
  const [oops, setOops] = useState(false);
  const shake = useAnimationControls();
  const timer = useRef();

  const dateLabel = target.toLocaleDateString("en-ZA", { day: "numeric", month: "long" });

  const handleClick = async () => {
    if (opened) return;

    if (!isBirthday) {
      setOops(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setOops(false), 3800);
      await shake.start({
        x: [0, -14, 14, -11, 11, -6, 6, 0],
        rotate: [0, -5, 5, -4, 4, -2, 2, 0],
        transition: { duration: 0.65, ease: "easeInOut" },
      });
      return;
    }
    setOpened(true);
  };

  return (
    <div className="gift-wrap">
      <div className="gift-stage">
        <AnimatePresence>
          {oops && (
            <motion.div
              className="oops"
              role="status"
              initial={{ opacity: 0, y: 14, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 380, damping: 20 }}
            >
              Oops, not yet! 🙈
              <small>You'll see your gift on {dateLabel}.</small>
            </motion.div>
          )}
        </AnimatePresence>

        {opened && <Confetti count={110} spread={300} />}

        <motion.div
          animate={opened ? { y: 0 } : { y: [0, -10, 0] }}
          transition={opened ? {} : { duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <motion.button
            className="gift-btn"
            onClick={handleClick}
            animate={shake}
            whileHover={opened ? undefined : { scale: 1.06 }}
            whileTap={opened ? undefined : { scale: 0.95 }}
            aria-label={isBirthday ? "Open your gift" : "Gift box, locked until your birthday"}
          >
            <AnimatePresence>
              {opened && (
                <motion.div
                  className="gift-glow"
                  initial={{ opacity: 0, scale: 0.3 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.9 }}
                />
              )}
            </AnimatePresence>

            <div className="gift-body">
              <div className="gift-band" />
            </div>

            <motion.div
              className="gift-lid-group"
              animate={opened ? { y: -120, x: -40, rotate: -32, opacity: 0.0 } : { y: 0, x: 0, rotate: 0, opacity: 1 }}
              transition={opened ? { duration: 1, ease: [0.2, 0.8, 0.2, 1] } : {}}
            >
              <div className="bow"><i /><i /><b /></div>
              <div className="gift-lid">
                <div className="gift-band" />
              </div>
            </motion.div>
          </motion.button>
        </motion.div>
      </div>

      {!opened && (
        <motion.div className="gift-label" whileHover={{ scale: 1.03 }}>
          {isBirthday ? <Gift size={20} color="#ffe03d" /> : <Lock size={20} color="#ffe03d" />}
          {isBirthday ? "Tap to open your gift" : "Tap to open your gift box"}
        </motion.div>
      )}

      <AnimatePresence>
        {opened && (
          <motion.div
            className="gift-card"
            initial={{ opacity: 0, y: 60, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.7, type: "spring", stiffness: 160, damping: 18 }}
          >
            <PartyPopper size={34} color="#ffe03d" style={{ marginBottom: 8 }} />
            <h3>{CONFIG.giftTitle}</h3>
            <p>{CONFIG.giftMessage}</p>
            <div className="hint">
              <Heart size={16} fill="#ff2fa0" color="#ff2fa0" /> {CONFIG.giftHint}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
