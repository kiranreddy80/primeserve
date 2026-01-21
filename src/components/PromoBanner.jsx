import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const banners = [
  "/banner.webp",
  "/banner2.webp",
  "/banner3.webp",
  "/banner4.webp",
];

export default function PromoBanner() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % banners.length);
    }, 2500);

    return () => clearInterval(interval);
  }, [paused]);

  return (
    /* ❌ Hidden below 768px */
    <section className="hidden md:block py-20 px-6">
      <div
        className="max-w-7xl mx-auto rounded-[36px] overflow-hidden relative"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={index}
            src={banners[index]}
            alt="promo banner"
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            className="w-full h-[260px] sm:h-[300px] md:h-[400px] object-cover absolute inset-0"
          />
        </AnimatePresence>

        {/* Height holder */}
        <div className="w-full h-[260px] sm:h-[300px] md:h-[400px]" />
      </div>
    </section>
  );
}
