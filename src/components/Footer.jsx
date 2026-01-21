import React from "react";
import { motion } from "framer-motion";

export default function Footer() {
  const services = [
    "AC Repair",
    "Home Cleaning",
    "Salon at Home",
    "Electrician",
    "Plumbing",
    "Carpenter",
  ];

  const company = ["About Us", "Careers", "Blog", "Press"];
  const support = ["Help Center", "Safety & Trust", "Refunds", "Contact"];

  return (
    <footer className="bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-6 py-14">

        {/* TOP GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* BRAND */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center">
                <span className="text-white font-extrabold">PS</span>
              </div>
              <div>
                <h4 className="text-lg font-extrabold text-slate-900">
                  PrimeServ
                </h4>
                <p className="text-sm text-slate-500">
                  Premium home services
                </p>
              </div>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              Book trusted professionals with transparent pricing, punctual
              service, and satisfaction guarantee.
            </p>

            {/* OFFICIAL STORE BADGES */}
            <div className="flex gap-3 pt-2">
              <img
                src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                alt="Download on the App Store"
                className="h-11 cursor-pointer"
              />
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                alt="Get it on Google Play"
                className="h-11 cursor-pointer"
              />
            </div>
          </motion.div>

          {/* SERVICES */}
          <div>
            <h4 className="text-sm font-semibold text-slate-800 mb-4">
              Services
            </h4>
            <ul className="space-y-2">
              {services.map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-sm text-slate-600 hover:text-slate-900 transition"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* COMPANY */}
          <div>
            <h4 className="text-sm font-semibold text-slate-800 mb-4">
              Company
            </h4>
            <ul className="space-y-2">
              {company.map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-sm text-slate-600 hover:text-slate-900 transition"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* SUPPORT */}
          <div>
            <h4 className="text-sm font-semibold text-slate-800 mb-4">
              Support
            </h4>
            <ul className="space-y-2">
              {support.map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-sm text-slate-600 hover:text-slate-900 transition"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="mt-12 pt-6 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} PrimeServ. All rights reserved.
          </p>

          <div className="flex gap-4 text-xs">
            <a href="/terms" className="text-slate-500 hover:text-slate-900">
              Terms
            </a>
            <a href="/privacy" className="text-slate-500 hover:text-slate-900">
              Privacy
            </a>
            <a href="#" className="text-slate-500 hover:text-slate-900">
              Sitemap
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
