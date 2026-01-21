import { motion } from "framer-motion";
import { useBooking } from "../context/BookingContext";

const services = [
  { id: 1, name: "Fan Repair", img: "/fann.jpg" },
  { id: 2, name: "Door Repair", img: "/doorrepair.webp" },
  { id: 3, name: "Switch Board Installation", img: "/switchboard.webp" },
  { id: 4, name: "Cupboard Installation", img: "/cupboard.webp" },
  { id: 5, name: "Drain Blockage Removal", img: "/drainblock.webp" },
  { id: 6, name: "Electrician Consultation", img: "/electricialwork.jpg" },
  { id: 7, name: "Plumber Consultation", img: "/plumber.jpg" },
];

export default function HomeRepair() {
  const { openBooking } = useBooking();

  return (
    <section className="py-24 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-extrabold text-slate-900 mb-10">
          Home Repair & Installation
        </h2>

        <div className="flex gap-6 overflow-x-auto no-scrollbar">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.05 }}
              className="min-w-[260px] rounded-3xl overflow-hidden shadow-xl bg-white cursor-pointer relative"
            >
              <img
                src={service.img}
                alt={service.name}
                className="h-52 w-full object-cover"
              />

              <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition flex items-center justify-center">
                <button
                  onClick={() => openBooking(service.name)}
                  className="bg-white text-black px-5 py-2 rounded-full font-semibold"
                >
                  Book Now
                </button>
              </div>

              <h3 className="p-4 text-lg font-semibold">{service.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
