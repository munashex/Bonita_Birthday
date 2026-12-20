import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const variants = {
  enter: (d) => ({ x: d > 0 ? 340 : -340, opacity: 0, scale: 0.88, rotate: d > 0 ? 7 : -7 }),
  center: { x: 0, opacity: 1, scale: 1, rotate: 0 },
  exit: (d) => ({ x: d > 0 ? -340 : 340, opacity: 0, scale: 0.88, rotate: d > 0 ? -7 : 7 }),
};

export default function PhotoSlider({ photos }) {
  const [[index, dir], setPage] = useState([0, 0]);

  const paginate = useCallback(
    (d) => setPage(([i]) => [(i + d + photos.length) % photos.length, d]),
    [photos.length]
  );
  const goTo = (i) => setPage(([cur]) => [i, i > cur ? 1 : -1]);

  // autoplay, resets whenever the slide changes
  useEffect(() => {
    const t = setTimeout(() => paginate(1), 5500);
    return () => clearTimeout(t);
  }, [index, paginate]);

  // keyboard arrows
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") paginate(1);
      if (e.key === "ArrowLeft") paginate(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [paginate]);

  const photo = photos[index];

  return (
    <div className="slider">
      <div className="slider-bg">
        <AnimatePresence mode="popLayout">
          <motion.img
            key={photo.src}
            src={photo.src}
            alt=""
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          />
        </AnimatePresence>
      </div>

      <div className="slider-stage">
        <button className="nav-btn prev" onClick={() => paginate(-1)} aria-label="Previous photo">
          <ChevronLeft />
        </button>

        <AnimatePresence initial={false} custom={dir}>
          <motion.figure
            key={photo.src}
            className="slide"
            custom={dir}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: "spring", stiffness: 240, damping: 28 }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.7}
            onDragEnd={(_, { offset, velocity }) => {
              const power = Math.abs(offset.x) * velocity.x;
              if (offset.x < -90 || power < -9000) paginate(1);
              else if (offset.x > 90 || power > 9000) paginate(-1);
            }}
          >
            <img src={photo.src} alt={photo.caption} draggable={false} />
            <figcaption>{photo.caption}</figcaption>
          </motion.figure>
        </AnimatePresence>

        <button className="nav-btn next" onClick={() => paginate(1)} aria-label="Next photo">
          <ChevronRight />
        </button>
      </div>

      <div className="thumbs">
        {photos.map((p, i) => (
          <motion.button
            key={p.src}
            className="thumb"
            onClick={() => goTo(i)}
            aria-label={`Show photo ${i + 1}`}
            aria-current={i === index}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.92 }}
          >
            <img src={p.src} alt="" />
          </motion.button>
        ))}
      </div>
    </div>
  );
}
