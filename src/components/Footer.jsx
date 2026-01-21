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
    <footer className="relative bg-gradient-to-br from-white/60 via-slate-50 to-slate-100/60 border-t border-slate-200/60">
      {/* Top glow */}
      <div className="absolute inset-x-0 -top-16 flex justify-center pointer-events-none">
        <div className="w-72 h-28 bg-blue-300/20 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* BRAND + SHORT */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg">
                <span className="text-white font-extrabold">PS</span>
              </div>
              <div>
                <h4 className="text-xl font-extrabold text-slate-900">PrimeServ</h4>
                <p className="text-sm text-slate-500">Premium home services, delivered.</p>
              </div>
            </div>

            <p className="text-sm text-slate-600 max-w-sm">
              Book trusted professionals for your home with transparent pricing, punctual service,
              and 100% satisfaction guarantee.
            </p>

            {/* App badges */}
            <div className="flex items-center gap-3 mt-2">
              <a
                href="#"
                className="flex items-center gap-3 bg-black text-white px-3 py-2 rounded-2xl shadow-md"
                aria-label="Download on the App Store"
              >
                {/* Apple icon */}
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M12 2C10.9 2 9.8 2.1 8.8 2.4 8.2 2.6 7.7 3 7.3 3.5 6.9 4 6.7 4.5 6.6 5.1 6.5 5.7 6.6 6.4 6.8 7.1 7.2 8.5 8.4 9.2 9 9.5 9.7 9.9 10.7 10.2 11.6 10.2c.5 0 1.1-.1 1.7-.3.6-.2 1.1-.5 1.6-.8.3-.2.6-.4.9-.4.2 0 .6.1 1.1.4.3.2.6.4 1 .7.6.5 1.1 1.1 1.4 1.7.3.6.5 1.1.4 1.6-.1.6-.5 1.1-1.1 1.7-.6.7-1.3 1.3-2.2 1.8-.8.5-1.8.9-2.9 1.1-.9.2-1.9.3-2.9.3-.5 0-1 0-1.5-.1-1.8-.2-3.2-1-4.2-2.1-1-1.1-1.6-2.6-1.6-4.3C3.6 9 6 6 9 6.1c.4 0 .8 0 1.2.2.6.4 1 .9 1.4 1.3.5.5.9.8 1.4 1.1.2.1.5.2.8.2.5 0 1-.2 1.5-.5.7-.5 1.3-1.3 1.6-2.1.2-.6.3-1.2.2-1.8-.1-.6-.4-1.1-.8-1.6-.3-.4-.8-.8-1.3-1.1C13.8 2.2 12.9 2 12 2z" />
                </svg>
                <span className="text-sm font-semibold">App Store</span>
              </a>

              <a
                href="#"
                className="flex items-center gap-3 bg-gradient-to-r from-green-500 to-green-600 text-white px-3 py-2 rounded-2xl shadow-md"
                aria-label="Get it on Google Play"
              >
                {/* Play icon */}
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M3.4 1.7v20.6L20.6 12 3.4 1.7zM6.1 4.4l10.2 6.1-6.1 3.7L6.1 4.4z" />
                </svg>
                <span className="text-sm font-semibold">Play Store</span>
              </a>
            </div>
          </motion.div>

          {/* SERVICES */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="space-y-4"
            aria-label="Services"
          >
            <h4 className="text-sm font-semibold text-slate-700 tracking-wide">Services</h4>
            <ul className="space-y-2">
              {services.map((s) => (
                <li key={s} className="text-sm">
                  <a href="#" className="text-slate-600 hover:text-slate-900 transition">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* COMPANY */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-4"
            aria-label="Company"
          >
            <h4 className="text-sm font-semibold text-slate-700 tracking-wide">Company</h4>
            <ul className="space-y-2">
              {company.map((c) => (
                <li key={c} className="text-sm">
                  <a href="#" className="text-slate-600 hover:text-slate-900 transition">
                    {c}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* SUPPORT & NEWSLETTER */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="space-y-4"
            aria-label="Support and newsletter"
          >
            <h4 className="text-sm font-semibold text-slate-700 tracking-wide">Support</h4>
            <ul className="space-y-2 mb-4">
              {support.map((s) => (
                <li key={s} className="text-sm">
                  <a href="#" className="text-slate-600 hover:text-slate-900 transition">
                    {s}
                  </a>
                </li>
              ))}
            </ul>

            {/* Newsletter */}
            <div>
              <label htmlFor="footer-news" className="text-sm font-medium text-slate-700">
                Subscribe for updates
              </label>
              <div className="mt-2 flex gap-2">
                <input
                  id="footer-news"
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-3 py-2 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-200"
                />
                <button className="px-4 py-2 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition">
                  Subscribe
                </button>
              </div>
            </div>

            {/* Social */}
            <div className="flex items-center gap-3 pt-2">
              <a href="#" aria-label="Instagram" className="p-2 rounded-full bg-white/80 shadow">
                {/* Insta */}
                <svg className="w-5 h-5 text-slate-700" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <rect x="3" y="3" width="18" height="18" rx="5" strokeWidth="1.5"></rect>
                  <circle cx="12" cy="12" r="3.2" strokeWidth="1.5"></circle>
                  <path d="M17.5 6.5h.01" strokeWidth="1.5" />
                </svg>
              </a>

              <a href="#" aria-label="Facebook" className="p-2 rounded-full bg-white/80 shadow">
                {/* Facebook */}
                <svg className="w-5 h-5 text-slate-700" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22 12a10 10 0 10-11.5 9.9v-7H8.8v-2.9h1.7V9.2c0-1.7 1-2.6 2.5-2.6.7 0 1.4.1 1.9.2v2.1h-1c-1 0-1.3.5-1.3 1.2v1.6h2.4l-.4 2.9h-2v7A10 10 0 0022 12z" />
                </svg>
              </a>

              <a href="#" aria-label="Twitter" className="p-2 rounded-full bg-white/80 shadow">
                {/* Twitter */}
                <svg className="w-5 h-5 text-slate-700" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22 5.9c-.6.3-1.3.6-2 .7.7-.4 1.2-1 1.4-1.7-.7.4-1.4.7-2.2.9C18.2 4.7 17 4 15.7 4c-1.7 0-3.1 1.4-3.1 3.1 0 .2 0 .5.1.7C9.6 7.6 6.2 6 4 3.6c-.3.6-.4 1.3-.4 2 0 1.4.7 2.6 1.8 3.3-.6 0-1.2-.2-1.7-.5v.1c0 1.8 1.3 3.4 3 3.7-.3.1-.6.1-.9.1-.2 0-.4 0-.6-.1.4 1.3 1.6 2.2 3 2.2-1.1.9-2.4 1.4-3.9 1.4-.3 0-.6 0-.9-.1 1.4.9 3 1.4 4.8 1.4 5.8 0 9-4.8 9-9V8c.6-.4 1.2-.9 1.6-1.4-.6.3-1.3.6-2 .7z" />
                </svg>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom row */}
        <div className="mt-12 border-t border-slate-200/50 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-600">
            © {new Date().getFullYear()} PrimeServ — All rights reserved.
          </p>

          <div className="flex items-center gap-4 text-sm">
            <a href="#" className="text-slate-600 hover:text-slate-900 transition">Terms</a>
            <a href="#" className="text-slate-600 hover:text-slate-900 transition">Privacy</a>
            <a href="#" className="text-slate-600 hover:text-slate-900 transition">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
