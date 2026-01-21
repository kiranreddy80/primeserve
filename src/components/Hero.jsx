import { motion, useScroll, useTransform } from "framer-motion";

export default function Hero() {
  /* Scroll-based depth (very subtle) */
  const { scrollYProgress } = useScroll();
  const imageY = useTransform(scrollYProgress, [0, 0.6], [0, -40]);
  const glowY = useTransform(scrollYProgress, [0, 0.6], [0, 30]);
  const scale = useTransform(scrollYProgress, [0, 0.6], [1, 1.04]);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Ambient Background */}
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-blue-200/40 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-300/30 rounded-full blur-[100px]" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 py-28 grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="space-y-7"
        >
          <h1 className="text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight tracking-tight">
            Premium Home Services,{" "}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Delivered With Care
            </span>
          </h1>

          <p className="text-slate-600 text-lg leading-relaxed max-w-lg">
            From beauty & cleaning to appliance repairs — PrimeServ connects you
            with trusted professionals for fast, high-quality service at your
            home.
          </p>

          {/* SEARCH BAR */}
          <div className="flex gap-3 items-center bg-white/70 backdrop-blur-xl border border-slate-200 shadow-lg shadow-slate-200/30 px-4 py-3 rounded-2xl">
            <input
              type="text"
              placeholder="Search for AC repair, beauty services, cleaning..."
              className="flex-1 bg-transparent outline-none placeholder-slate-500 text-slate-800"
            />
            <motion.button
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-2.5 rounded-xl font-semibold shadow-lg shadow-blue-300/40"
            >
              Search
            </motion.button>
          </div>

          {/* TRUST POINTS */}
          <div className="flex gap-12 pt-2">
            <motion.div whileHover={{ y: -2 }}>
              <p className="text-3xl font-bold text-slate-900">50K+</p>
              <p className="text-slate-600 text-sm mt-1">Happy Customers</p>
            </motion.div>

            <motion.div whileHover={{ y: -2 }}>
              <p className="text-3xl font-bold text-slate-900">5,000+</p>
              <p className="text-slate-600 text-sm mt-1">Service Partners</p>
            </motion.div>
          </div>
        </motion.div>

        {/* RIGHT IMAGE COLLAGE — SCROLL DEPTH + MICRO INTERACTIONS */}
        {/* RIGHT — VERTICAL STORY STACK */}
<motion.div
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.9, ease: "easeOut" }}
  className="relative flex justify-center"
>
  <div className="w-full max-w-md space-y-4">
    {/* MAIN IMAGE */}
    <motion.div
      whileHover={{ scale: 1.03 }}
      className="overflow-hidden rounded-[28px] shadow-xl"
    >
      <img
        src="/womenfacial.jpg"
        alt="Salon Service"
        className="h-56 w-full object-cover"
      />
    </motion.div>

    {/* SECONDARY ROW */}
    <div className="grid grid-cols-2 gap-4">
      {[
        "/fullhomeclean.jpg",
        "/acservice.jpg",
        "/plumber.jpg",
        "/electricialwork.jpg",
      ].map((img, i) => (
        <motion.div
          key={i}
          whileHover={{ y: -6 }}
          className="overflow-hidden rounded-2xl shadow-lg"
        >
          <img src={img} className="h-36 w-full object-cover" />
        </motion.div>
      ))}
    </div>
  </div>

  {/* Ambient glow */}
  <div className="absolute -bottom-6 left-1/2 -translate-x-1/2
                  w-72 h-24 bg-blue-400/40 blur-3xl rounded-full" />
</motion.div>

      </div>
    </section>
  );
}
