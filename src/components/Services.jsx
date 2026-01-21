import React from "react";
import { motion } from "framer-motion";
import { useBooking } from "../context/BookingContext";

const services = [
  {
    id: 1,
    name: "AC Repair & Service",
    img: "/acservice.jpg",
  },
  {
    id: 2,
    name: "Home Cleaning",
    img: "/fullhomeclean.jpg",
  },
  {
    id: 3,
    name: "Salon for Women",
    img: "/womenfacial.jpg",
  },
  {
    id: 4,
    name: "Electrician",
    img: "/electricialwork.jpg",
  },
  {
    id: 5,
    name: "Plumber",
    img: "/plumber.jpg",
  },
  {
    id: 6,
    name: "Carpenter",
    img: "/carpenter.jpg",
  },
];

export default function Services() {
  const { openBooking } = useBooking();

  return (
    <section className="py-24 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        {/* TITLE */}
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-extrabold text-slate-900 text-center tracking-tight"
        >
          Popular Services
        </motion.h2>

        <p className="text-gray-600 text-center mt-2 mb-14">
          Trusted professionals for your everyday home needs
        </p>

        {/* SERVICES GRID */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              whileHover={{ scale: 1.05 }}
              onClick={() => openBooking(service.name)}
              className="group cursor-pointer"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-lg bg-white/60 backdrop-blur-md border border-slate-200">
                {/* IMAGE */}
                <img
                  src={service.img}
                  alt={service.name}
                  className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-500"
                />

                {/* GRADIENT OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent opacity-70 group-hover:opacity-90 transition-all" />

                {/* SERVICE NAME */}
                <h3 className="absolute bottom-3 left-1/2 -translate-x-1/2 text-white text-sm font-semibold drop-shadow text-center w-full px-2">
                  {service.name}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
