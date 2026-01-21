import React from "react";
import { motion } from "framer-motion";

export default function DownloadSection() {
  return (
    <section className="relative w-full py-24 bg-gradient-to-br from-white via-blue-50 to-indigo-100 overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-10 right-10 w-72 h-72 bg-blue-300/30 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-300/20 rounded-full blur-[140px]" />

      <div className="relative max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-16">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="flex-1"
        >
          <h2 className="text-5xl font-extrabold text-slate-900 leading-tight">
            Download the{" "}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              PrimeServ App
            </span>
          </h2>

          <p className="mt-5 text-gray-600 text-lg max-w-lg">
            Book services instantly, track bookings, unlock offers, and enjoy
            a seamless home-service experience.
          </p>
        </motion.div>

        {/* RIGHT – AUTO-SCROLL WEBSITE MOCKUP */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex-1 flex justify-center"
        >
          <div className="relative w-[300px] md:w-[360px]">

            {/* Glow */}
            <div className="absolute -inset-6 bg-gradient-to-br from-blue-500/30 to-indigo-500/30 blur-[90px] rounded-full" />

            {/* Phone Frame */}
            <div className="relative rounded-[36px] overflow-hidden
                            bg-black border-[10px] border-slate-900
                            shadow-[0_40px_80px_rgba(0,0,0,0.25)]">

              {/* Notch */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 
                              w-24 h-5 bg-black rounded-full z-10" />

              {/* Auto Scroll Container */}
              <div className="relative h-[520px] overflow-hidden">
                <div className="absolute inset-0 animate-autoScroll">
                  <iframe
                    src="https://primeserve.vercel.app/"
                    title="PrimeServ App Preview"
                    className="w-full h-[900px] bg-white"
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Auto Scroll Animation */}
      <style>{`
        @keyframes autoScroll {
          0% { transform: translateY(0); }
          45% { transform: translateY(-380px); }
          55% { transform: translateY(-380px); }
          100% { transform: translateY(0); }
        }

        .animate-autoScroll {
          animation: autoScroll 12s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
