import React from "react";
import { motion } from "framer-motion";
import { useBooking } from "../context/BookingContext";

const beautyServices = [
  {
    id: 1,
    
    name: "Pedicure & Manicure",
    img: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=800",
  },
  {
    id: 2,
    name: "Waxing & Threading",
    img: "/waxing.jpg",
  },
  {
    id: 3,
    name: "Facial & Cleanup",
img: "/womencutting.webp"
  },
  {
    id: 4,
    name: "Bridal Makeup",
    img: "/bridal.jpg",
  },
  {
    id: 5,
   
     name: "Hair Spa & Styling",
    img: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800",
  },
  {
    id: 6,
    name: "Home Massage",
    img: "/menmassage.jpg"
  },
];

export default function BeautySection() {
  const { openBooking } = useBooking();

  return (
    <section className="w-full py-28 bg-gradient-to-br from-white to-indigo-50">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">

        {/* LEFT — CURVED IMAGE */}
     <motion.div
  initial={{ opacity: 0, x: -40 }}
  whileInView={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.7 }}
  className="relative w-full h-[520px] overflow-hidden shadow-2xl rounded-[40px]"
  style={{
    clipPath:
      "path('M0,0 H100% V65% C75% 85% 25% 35% 0 50% Z')",
  }}
>
  <img
    src="/faceclean.webp"
    alt="men massage"
    className="w-full h-full object-cover"
  />
</motion.div>
{/* RIGHT — TEXT + GRID */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="space-y-8"
        >
          {/* Text Section */}
          <div className="space-y-4">
            <h2 className="text-5xl font-extrabold text-gray-900 leading-tight">
              Beauty & Salon
              <br /> At Your Home
            </h2>

            <p className="text-gray-600 text-lg max-w-md">
              Experience premium salon treatments from trained beauticians —
              right at your doorstep.
            </p>

            <div className="flex gap-4 pt-2">
              <button className="px-6 py-3 rounded-xl bg-indigo-600 text-white font-semibold shadow-md hover:bg-indigo-700 transition">
                Explore Services
              </button>

              <button
                onClick={() => openBooking("Beauty Service")}
                className="px-6 py-3 rounded-xl bg-gray-200 text-gray-900 font-semibold hover:bg-gray-300 transition"
              >
                Book Now
              </button>
            </div>
          </div>

          {/* GRID — SEPARATED WITH SPACING */}
          <div className="grid grid-cols-2 gap-6 pt-4">
            {beautyServices.map((item, index) => (
              <motion.div
  key={item.id}
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5, delay: index * 0.07 }}
  className="relative group h-44 rounded-2xl overflow-hidden shadow-lg"
>
  <img
    src={item.img}
    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
  />

  {/* ALWAYS-VISIBLE SERVICE NAME TAG */}
  <div className="absolute bottom-3 left-3 bg-white/80 backdrop-blur-md text-gray-900 
                  px-3 py-1 rounded-lg text-sm font-semibold shadow-sm">
    {item.name}
  </div>

  {/* BOOK NOW OVERLAY ON HOVER */}
  <button
    onClick={() => openBooking(item.name)}
    className="absolute inset-0 opacity-0 group-hover:opacity-100 text-white 
               flex items-center justify-center bg-black/40 backdrop-blur-sm 
               text-sm font-semibold transition-all duration-500"
  >
    Book Now
  </button>
</motion.div>

            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
