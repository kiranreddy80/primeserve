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
    <section className="relative py-20 px-4 sm:px-6 bg-white overflow-hidden">
      {/* Soft background accents */}
      <div className="absolute -top-24 left-10 w-72 h-72 bg-blue-100/40 rounded-full blur-3xl" />
      <div className="absolute -bottom-24 right-10 w-72 h-72 bg-indigo-100/40 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto">
        {/* TITLE */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl font-extrabold text-slate-900 text-center"
        >
          Choose Your City
        </motion.h2>

        <p className="text-gray-600 text-center mt-3 max-w-xl mx-auto text-sm sm:text-base">
          Select your city to see available home services near you.
        </p>

        {/* RESPONSIVE GRID */}
        <div
          className="
            mt-14
            grid
            grid-cols-2
            sm:grid-cols-3
            md:grid-cols-4
            lg:flex
            lg:justify-center
            gap-6
          "
        >
          {cities.map((city, index) => (
            <motion.div
              key={city.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="group cursor-pointer flex justify-center"
            >
              {/* CARD */}
              <div
                className="
                  relative
                  w-full
                  max-w-[150px]
                  sm:max-w-[160px]
                  h-40
                  sm:h-44
                  rounded-3xl
                  overflow-hidden
                  bg-white/60
                  backdrop-blur-xl
                  border border-white/50
                  shadow-[0_18px_35px_rgba(0,0,0,0.08)]
                  transition-all duration-500
                "
              >
                {/* IMAGE */}
                <img
                  src={city.img}
                  alt={city.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />

                {/* CITY NAME */}
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-center">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold text-white bg-black/40 backdrop-blur-md">
                    {city.name}
                  </span>
                </div>

                {/* HOVER RING */}
                <div className="absolute inset-0 rounded-3xl ring-1 ring-white/40 opacity-0 group-hover:opacity-100 transition pointer-events-none" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
