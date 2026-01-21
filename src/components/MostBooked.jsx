import React from "react";
import { motion } from "framer-motion";
import { useBooking } from "../context/BookingContext";

const mostBooked = [
  { id: 1, name: "Full Home Cleaning", img: "/fullhomeclean.jpg" },
  { id: 2, name: "Women's Salon – Waxing & Facial", img: "/womenfacial.jpg" },
  { id: 3, name: "AC Service & Repair starting at 999", img: "/acservice.jpg" },
  { id: 4, name: "Carpet & Sofa Cleaning", img: "/sofacleaning.jpg" },
  { id: 5, name: "Electrician – All Repairs", img: "/electricialwork.jpg" },
  { id: 6, name: "Plumber – Installations", img: "/plumber.jpg" },
];

// helper to generate realistic random prices
const getRandomPrice = () => {
  const prices = [299, 399, 499, 599, 699, 799, 999];
  return prices[Math.floor(Math.random() * prices.length)];
};

export default function MostBooked() {
  const { openBooking } = useBooking();

  return (
    <section className="py-24 bg-white relative">
      {/* Soft Gradient Corners */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-blue-100/40 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-indigo-100/40 rounded-full blur-3xl -z-10" />

      <div className="max-w-6xl mx-auto px-6">
        {/* HEADING */}
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold text-center text-gray-900"
        >
          Most Booked Services
        </motion.h2>

        <p className="text-center text-gray-500 mt-2 mb-16 text-lg">
          Highly rated services our customers book the most.
        </p>

        {/* GRID */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-12">
          {mostBooked.map((item, index) => {
            const price = getRandomPrice();

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.06 }}
                whileHover={{ y: -6 }}
                className="bg-white rounded-3xl
                           shadow-[0_8px_30px_rgb(0,0,0,0.06)]
                           hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)]
                           transition-all duration-500 overflow-hidden cursor-pointer"
              >
                {/* IMAGE */}
                <div className="relative">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-56 object-cover rounded-t-3xl
                               transition duration-700 hover:scale-105"
                  />

                  {/* PRICE BADGE */}
                  <div
                    className="absolute top-1 right-3
                               px-4 py-1.5 rounded-full
                               text-xs font-semibold text-white
                               bg-gradient-to-r from-blue-600 to-indigo-600
                               shadow-lg"
                  >
                    Starts from ₹{price}
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-b from-white/30 to-transparent" />
                </div>

                {/* CONTENT */}
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {item.name}
                  </h3>

                  <motion.button
                    whileHover={{ scale: 1.06 }}
                    onClick={() => openBooking(item.name)}
                    className="mt-5 px-5 py-2.5 text-sm
                               bg-gray-900 text-white rounded-full
                               font-medium shadow-md hover:bg-gray-800 transition"
                  >
                    Book Now
                  </motion.button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
