import React from "react";
import { motion } from "framer-motion";

export default function WhyChooseUs() {
  const features = [
    {
      id: 1,
      title: "Verified Professionals",
      desc: "Background-checked and certified experts.",
      icon: "https://cdn-icons-png.flaticon.com/512/992/992700.png",
    },
    {
      id: 2,
      title: "On-Time Service",
      desc: "Guaranteed punctuality and fast response.",
      icon: "https://cdn-icons-png.flaticon.com/512/2920/2920256.png",
    },
    {
      id: 3,
      title: "Transparent Pricing",
      desc: "No hidden charges — pay exactly what you see.",
      icon: "https://cdn-icons-png.flaticon.com/512/992/992655.png",
    },
    {
      id: 4,
      title: "High-Quality Standard",
      desc: "Top-rated service with 100% satisfaction.",
      icon: "https://cdn-icons-png.flaticon.com/512/456/456212.png",
    },
  ];

  return (
    <section className="relative w-full py-24 bg-gradient-to-br from-white via-blue-50 to-indigo-100 overflow-hidden">
      
      {/* Glowing background shapes */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-300/30 rounded-full blur-[140px]"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-300/20 rounded-full blur-[160px]"></div>

      <div className="relative max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT IMAGE MOCKUP */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <div className="relative w-[350px] md:w-[420px]">
            <div className="absolute inset-0 bg-blue-500/20 blur-[90px] rounded-3xl"></div>

            <img
              src="/primeserve.png"
              alt="Why Choose Us"
              className="relative rounded-3xl shadow-2xl border border-white/40 w-full"
            />
          </div>
        </motion.div>

        {/* RIGHT FEATURES */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="space-y-10"
        >
          <h2 className="text-5xl font-extrabold text-slate-900 leading-tight">
            Why Choose{" "}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              PrimeServ?
            </span>
          </h2>

          <p className="text-gray-600 text-lg max-w-lg">
            We combine high-quality service, trusted professionals, and fast
            booking to ensure a seamless home-service experience.
          </p>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="p-6 rounded-3xl bg-white/50 backdrop-blur-xl border border-white/40 shadow-xl flex items-start gap-4 hover:shadow-2xl transition-all cursor-pointer"
              >
                <img src={item.icon} className="w-10 h-10" alt={item.title} />

                <div>
                  <h3 className="text-lg font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm mt-1">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
