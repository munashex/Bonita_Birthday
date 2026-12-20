import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Play } from "lucide-react";

export default function VideoCard({ src, caption }) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);

  const start = () => {
    ref.current?.play();
    setPlaying(true);
  };

  return (
    <>
      <motion.div
        className="video-card"
        initial={{ scale: 0.94, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ type: "spring", stiffness: 120, damping: 20 }}
      >
        <video
          ref={ref}
          src={src}
          controls={playing}
          playsInline
          preload="metadata"
          onPause={(e) => e.currentTarget.ended && setPlaying(false)}
          onEnded={() => setPlaying(false)}
        />
        <AnimatePresence>
          {!playing && (
            <motion.button
              className="play-overlay"
              onClick={start}
              aria-label="Play video"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.span
                className="play-circle"
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 1.8, repeat: Infinity }}
                whileHover={{ scale: 1.15 }}
              >
                <Play size={38} fill="#1b0a2e" />
              </motion.span>
            </motion.button>
          )}
        </AnimatePresence>
      </motion.div>
      <p className="video-cap">{caption}</p>
    </>
  );
}
