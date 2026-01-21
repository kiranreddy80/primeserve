import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Search, ShoppingCart, User, ChevronDown } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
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
      <div className="max-w-7xl mx-auto px-6">
        <div className="h-20 flex items-center gap-6">

          {/* LEFT: LOGO + MENU */}
          <div className="flex items-center gap-8 shrink-0">
            {/* LOGO */}
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 
                              text-white flex items-center justify-center font-extrabold">
                PS
              </div>
              <span className="font-extrabold text-lg text-slate-900">
                PrimeServ
              </span>
            </div>

            {/* CATEGORY MENU */}
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
              {["Revamp", "Native", "Beauty"].map((item) => (
                <button
                  key={item}
                  className="hover:text-slate-900 transition relative group"
                >
                  {item}
                  <span className="absolute left-0 -bottom-1 h-[2px] w-0 
                                   bg-gradient-to-r from-blue-600 to-indigo-600
                                   transition-all group-hover:w-full" />
                </button>
              ))}
            </nav>
          </div>

          {/* CENTER: LOCATION */}
          <button
            className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl 
                       border border-slate-200 hover:border-slate-300 transition
                       text-sm text-slate-700 min-w-[230px]"
          >
            <MapPin size={16} className="text-blue-600" />
            <span className="truncate">Banjara Hills, Hyderabad</span>
            <ChevronDown size={16} />
          </button>

          {/* SEARCH */}
          <div className="flex-1 max-w-xl hidden md:block">
            <div
              className="flex items-center gap-3 px-4 py-2.5 rounded-xl 
                         border border-slate-200
                         focus-within:border-blue-500
                         transition"
            >
              <Search size={18} className="text-slate-500" />
              <input
                type="text"
                placeholder="Search for services"
                className="w-full outline-none text-sm placeholder-slate-500 text-slate-800"
              />
            </div>
          </div>

          {/* RIGHT: ACTIONS */}
          <div className="flex items-center gap-4 shrink-0">
            <button className="p-2 rounded-full hover:bg-slate-100 transition">
              <ShoppingCart size={20} className="text-slate-700" />
            </button>

            <button className="p-2 rounded-full hover:bg-slate-100 transition">
              <User size={20} className="text-slate-700" />
            </button>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
