import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Cake, Camera, ChevronDown, Clapperboard, Gift, Heart, Sparkles } from "lucide-react";
import Ribbons from "./components/Ribbons.jsx";
import Countdown from "./components/Countdown.jsx";
import GiftBox from "./components/GiftBox.jsx";
import PhotoSlider from "./components/PhotoSlider.jsx";
import VideoCard from "./components/VideoCard.jsx";
import Confetti from "./components/Confetti.jsx";
import { CONFIG, getBirthdayInfo } from "./config.js";

// Add ?preview=birthday to the URL to test the unlocked gift (e.g. http://localhost:5173/?preview=birthday)
const FORCE_BIRTHDAY = new URLSearchParams(window.location.search).get("preview") === "birthday";

function useBirthday() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const info = getBirthdayInfo(now);
  return {
    isBirthday: FORCE_BIRTHDAY || info.isBirthday,
    target: info.target,
    remaining: info.target.getTime() - now.getTime(),
  };
}

function SectionHead({ icon: Icon, title, text }) {
  return (
    <div className="sec-head">
      <Icon className="sec-icon" size={30} />
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

export default function App() {
  const { isBirthday, target, remaining } = useBirthday();
  const letters = CONFIG.name.split("");

  return (
    <>
      <div className="bg" />
      <Ribbons />

      <main>
        <section className="hero">
          <motion.div
            className="hero-pill"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Cake size={18} color="#ffe03d" />
            {isBirthday ? "It's today!" : `Counting down to ${target.toLocaleDateString("en-ZA", { day: "numeric", month: "long" })}`}
          </motion.div>

          <h1 className="hero-name" aria-label={CONFIG.name}>
            {letters.map((l, i) => (
              <motion.span
                key={i}
                initial={{ y: 90, opacity: 0, rotate: -8 }}
                animate={{ y: 0, opacity: 1, rotate: 0 }}
                transition={{ delay: 0.25 + i * 0.07, type: "spring", stiffness: 200, damping: 14 }}
              >
                {l}
              </motion.span>
            ))}
          </h1>

          <motion.p
            className="hero-sub"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            {isBirthday ? `Happy Birthday, ${CONFIG.nickname}! 🎉` : `A birthday site for ${CONFIG.nickname}`}
          </motion.p>

          {isBirthday ? (
            <div style={{ position: "relative", height: 0 }}>
              <Confetti count={120} spread={380} />
            </div>
          ) : (
            <>
              <motion.p className="hero-tag" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}>
                {CONFIG.tagline}
              </motion.p>
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, type: "spring", stiffness: 120, damping: 16 }} style={{ width: "100%", display: "flex", justifyContent: "center" }}>
                <Countdown remaining={remaining} />
              </motion.div>
            </>
          )}

          <motion.a
            href="#gift"
            className="scroll-hint"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          >
            <ChevronDown size={18} /> scroll for your surprise
          </motion.a>
        </section>

        <section id="gift">
          <SectionHead icon={Gift} title="Your gift" text="Something is wrapped and waiting. Give it a tap." />
          <GiftBox isBirthday={isBirthday} target={target} />
        </section>

        <section id="photos">
          <SectionHead icon={Camera} title="Moments" text="Swipe, drag or tap the arrows. A few of my favourites of you." />
          <PhotoSlider photos={CONFIG.photos} />
        </section>

        <section id="video">
          <SectionHead icon={Clapperboard} title="Press play" />
          <VideoCard src={CONFIG.video.src} caption={CONFIG.video.caption} />
        </section>
      </main>

      <footer>
        <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 1.3, repeat: Infinity }}>
          <Heart fill="#ff2fa0" color="#ff2fa0" size={30} />
        </motion.div>
        <strong>With love, from {CONFIG.from}</strong>
        <span style={{ display: "inline-flex", gap: 6, alignItems: "center" }}>
          <Sparkles size={14} /> made just for {CONFIG.name}
        </span>
      </footer>
    </>
  );
}
