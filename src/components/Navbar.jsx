import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Search,
  ShoppingCart,
  User,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className={`fixed top-0 inset-x-0 z-50 transition-all ${
          scrolled
            ? "bg-white/90 backdrop-blur-xl shadow-[0_4px_20px_rgba(0,0,0,0.08)]"
            : "bg-white"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="h-16 sm:h-20 flex items-center justify-between gap-4">

            {/* LEFT: LOGO */}
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 
                              text-white flex items-center justify-center font-extrabold">
                PS
              </div>
              <span className="font-extrabold text-lg text-slate-900">
                PrimeServ
              </span>
            </div>

            {/* DESKTOP MENU */}
            <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-600">
              {["Revamp", "Native", "Beauty"].map((item) => (
                <button
                  key={item}
                  className="hover:text-slate-900 relative group"
                >
                  {item}
                  <span
                    className="absolute left-0 -bottom-1 h-[2px] w-0 
                               bg-gradient-to-r from-blue-600 to-indigo-600
                               transition-all group-hover:w-full"
                  />
                </button>
              ))}
            </nav>

            {/* LOCATION (DESKTOP) */}
            <button
              className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl 
                         border border-slate-200 hover:border-slate-300 transition
                         text-sm text-slate-700 max-w-[240px]"
            >
              <MapPin size={16} className="text-blue-600" />
              <span className="truncate">Banjara Hills, Hyderabad</span>
              <ChevronDown size={16} />
            </button>

            {/* SEARCH (DESKTOP) */}
            <div className="hidden lg:block flex-1 max-w-xl">
              <div
                className="flex items-center gap-3 px-4 py-2.5 rounded-xl 
                           border border-slate-200 focus-within:border-blue-500 transition"
              >
                <Search size={18} className="text-slate-500" />
                <input
                  type="text"
                  placeholder="Search for services"
                  className="w-full outline-none text-sm placeholder-slate-500 text-slate-800"
                />
              </div>
            </div>

            {/* RIGHT ACTIONS */}
            <div className="flex items-center gap-3">
              <button className="p-2 rounded-full hover:bg-slate-100 transition">
                <ShoppingCart size={20} className="text-slate-700" />
              </button>

              <button className="p-2 rounded-full hover:bg-slate-100 transition hidden sm:flex">
                <User size={20} className="text-slate-700" />
              </button>

              {/* MOBILE MENU BUTTON */}
              <button
                className="lg:hidden p-2 rounded-full hover:bg-slate-100 transition"
                onClick={() => setMobileOpen(true)}
              >
                <Menu size={22} />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* BACKDROP */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 z-40"
              onClick={() => setMobileOpen(false)}
            />

            {/* SLIDE PANEL */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="fixed top-0 right-0 w-[85%] max-w-sm h-full bg-white z-50 shadow-xl p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="font-bold text-lg">Menu</span>
                <button onClick={() => setMobileOpen(false)}>
                  <X size={22} />
                </button>
              </div>

              {/* SEARCH */}
              <div className="mb-6">
                <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl border border-slate-200">
                  <Search size={18} />
                  <input
                    type="text"
                    placeholder="Search services"
                    className="w-full outline-none text-sm"
                  />
                </div>
              </div>

              {/* LOCATION */}
              <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 text-sm mb-6 w-full">
                <MapPin size={16} className="text-blue-600" />
                <span className="truncate">Select Location</span>
                <ChevronDown size={16} />
              </button>

              {/* LINKS */}
              <div className="space-y-4 text-sm font-medium">
                {["Revamp", "Native", "Beauty"].map((item) => (
                  <button
                    key={item}
                    className="block w-full text-left text-slate-700 hover:text-slate-900"
                  >
                    {item}
                  </button>
                ))}
              </div>

              {/* ACCOUNT */}
              <div className="mt-8 border-t pt-4">
                <button className="flex items-center gap-2 text-sm text-slate-700">
                  <User size={18} /> Account
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
