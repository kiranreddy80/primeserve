import { motion } from "framer-motion";

export default function CitySelection() {
  const cities = [
    { name: "Hyderabad", img: "/hyd.jpg" },
    { name: "Bangalore", img: "/ben.jpg" },
    { name: "Chennai", img: "/chennai.jpg" },
    { name: "Delhi", img: "/delhi.jpg" },
    { name: "Mumbai", img: "/mumbai.jpg" },
    { name: "Pune", img: "/pune.jpg" },
    { name: "Kolkata", img: "/kolkata.jpg" },
    
    
  ];

  return (
    <section className="relative py-20 px-6 bg-white overflow-hidden">
      {/* Soft background accents */}
      <div className="absolute -top-20 left-10 w-72 h-72 bg-blue-100/40 rounded-full blur-3xl" />
      <div className="absolute -bottom-20 right-10 w-72 h-72 bg-indigo-100/40 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto">
        {/* TITLE */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-extrabold text-slate-900 text-center"
        >
          Choose Your City
        </motion.h2>

        <p className="text-gray-600 text-center mt-3 max-w-xl mx-auto">
          Select your city to see available home services near you.
        </p>

        {/* CITY GRID / STRIP */}
        <div className="mt-14 flex gap-8 overflow-x-auto no-scrollbar px-2 justify-center">
          {cities.map((city, index) => (
            <motion.div
              key={city.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ y: -8 }}
              className="group shrink-0 cursor-pointer"
            >
              {/* GLASS CARD */}
              <div
                className="relative w-36 h-44 rounded-3xl overflow-hidden
                           bg-white/60 backdrop-blur-xl
                           border border-white/50
                           shadow-[0_20px_40px_rgba(0,0,0,0.08)]
                           transition-all duration-500"
              >
                {/* IMAGE */}
                <img
                  src={city.img}
                  alt={city.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent opacity-70" />

                {/* CITY NAME */}
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-center">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold text-white bg-black/40 backdrop-blur-md">
                    {city.name}
                  </span>
                </div>

                {/* HOVER RING */}
                <div className="absolute inset-0 rounded-3xl ring-1 ring-white/40 pointer-events-none opacity-0 group-hover:opacity-100 transition" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
