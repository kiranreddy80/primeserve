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

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % banners.length);
    }, 3000); // ⏱️ 2 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto rounded-[36px] overflow-hidden relative">

        <AnimatePresence mode="wait">
          <motion.img
            key={index}
            src={banners[index]}
            alt="promo banner"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="w-full h-[300px] md:h-[400px] object-cover absolute inset-0"
          />
        </AnimatePresence>

        {/* Spacer to maintain height */}
        <div className="w-full h-[300px] md:h-[400px]" />
      </div>
    </section>
  );
}
