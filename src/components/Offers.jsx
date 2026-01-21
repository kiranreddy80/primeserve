import React from "react";
import { motion } from "framer-motion";
import { useBooking } from "../context/BookingContext";

const offers = [
  {
    id: 1,
    title: "Flat 30% OFF on Home Cleaning",
    desc: "Limited time festive offer",
    img: "/fullhomeclean.jpg",
    tag: "HOT DEAL",
  },
  {
    id: 2,
    title: "Salon Services at Home – 20% OFF",
    desc: "For new customers only",
    img: "/womenfacial.jpg",
    tag: "NEW",
  },
  {
    id: 3,
    title: "AC Repair – Starting at ₹299",
    desc: "Expert professionals for fast service",
    img: "/acservice.jpg",
    tag: "POPULAR",
  },
  {
    id: 4,
    title: "Pest Control – 40% OFF",
    desc: "Safe & long-lasting solutions",
    img: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=800",
    tag: "LIMITED",
  },
];

export default function Offers() {
  const { openBooking } = useBooking();

  return (
    <section className="py-20 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* TITLE */}
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-extrabold text-center text-slate-900"
        >
          Offers & Discounts
        </motion.h2>

        <p className="text-center text-gray-600 mt-2 mb-10">
          Grab the best deals before they expire!
        </p>

        {/* SCROLLABLE CARDS */}
        <div
          className="flex gap-6 pb-4 overflow-x-auto no-scrollbar"
          onWheel={(e) => {
            const container = e.currentTarget;
            if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
              e.preventDefault();
              container.scrollLeft += e.deltaY;
            }
          }}
        >
          {offers.map((offer, index) => (
            <motion.div
              key={offer.id}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.07 }}
              whileHover={{ scale: 1.04 }}
              className="relative min-w-[300px] sm:min-w-[340px] rounded-3xl overflow-hidden
                         shadow-xl border border-white/40 bg-white/50 backdrop-blur-lg
                         cursor-pointer group"
            >
              {/* IMAGE */}
              <img
                src={offer.img}
                alt={offer.title}
                className="h-60 w-full object-cover group-hover:scale-110
                           transition-all duration-700"
              />

              {/* OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />

              {/* TAG */}
              <span className="absolute top-3 left-3 px-3 py-1 text-xs font-semibold
                               bg-white/90 text-slate-900 rounded-full shadow">
                {offer.tag}
              </span>

              {/* CONTENT */}
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <h3 className="text-xl font-semibold drop-shadow">
                  {offer.title}
                </h3>
                <p className="text-sm opacity-90">{offer.desc}</p>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  onClick={() => openBooking(offer.title)}
                  className="mt-4 px-5 py-2 bg-white/90 text-slate-900
                             text-sm font-semibold rounded-xl shadow-md
                             opacity-0 group-hover:opacity-100
                             translate-y-3 group-hover:translate-y-0
                             transition-all duration-500"
                >
                  Book Now
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
