import { useBooking } from "../context/BookingContext";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { X, User, Phone, MapPin, Calendar, Clock } from "lucide-react";

export default function BookingDrawer() {
  const { isOpen, selectedService, closeBooking } = useBooking();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    location: "",
    date: "",
    time: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);

    setTimeout(() => {
      closeBooking();
      setSubmitted(false);
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* BACKDROP */}
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-[2px] z-[80]"
            onClick={closeBooking}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* DRAWER */}
          <motion.div
            className="fixed top-0 right-0 h-full w-full sm:w-[420px] 
                        bg-white/80 backdrop-blur-xl shadow-xl 
                        border-l border-white/40 z-[90] 
                        rounded-l-[32px] overflow-hidden"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            {/* FLOATING CLOSE BUTTON */}
            <button
              onClick={closeBooking}
              className="absolute top-5 right-5 bg-white p-2 rounded-full shadow-md 
                         hover:bg-gray-100 transition z-[99]"
            >
              <X size={22} className="text-gray-700" />
            </button>

            {/* HEADER BANNER */}
            <div className="bg-gradient-to-br from-indigo-600 to-indigo-500 text-white px-7 py-10 rounded-bl-[32px]">
              <h2 className="text-3xl font-bold">Book Now</h2>
              <p className="text-sm mt-1 opacity-90">{selectedService}</p>
            </div>

            {/* FORM */}
            <div className="px-7 pt-8 pb-12 overflow-y-auto h-[78%]">

              {!submitted ? (
                <div className="space-y-6">

                  {/* INPUT FIELD */}
                  {[
                    { label: "Full Name", icon: <User size={18} />, key: "name", type: "text", placeholder: "Enter your name" },
                    { label: "Phone Number", icon: <Phone size={18} />, key: "phone", type: "tel", placeholder: "Enter your phone number" },
                    { label: "Location", icon: <MapPin size={18} />, key: "location", type: "text", placeholder: "Your address/location" },
                    { label: "Preferred Date", icon: <Calendar size={18} />, key: "date", type: "date" },
                    { label: "Preferred Time", icon: <Clock size={18} />, key: "time", type: "time" },
                  ].map((field) => (
                    <div key={field.key}>
                      <label className="text-sm font-semibold text-gray-700">
                        {field.label}
                      </label>

                      <div className="flex items-center gap-3 mt-2 px-4 py-3 bg-white border border-gray-200  
                                      rounded-xl shadow-sm focus-within:ring-2 focus-within:ring-indigo-400 transition">
                        <span className="text-gray-500">{field.icon}</span>

                        <input
                          type={field.type}
                          placeholder={field.placeholder}
                          className="w-full outline-none text-sm bg-transparent"
                          onChange={(e) =>
                            setFormData({ ...formData, [field.key]: e.target.value })
                          }
                        />
                      </div>
                    </div>
                  ))}

                  {/* BUTTON */}
                  <button
                    onClick={handleSubmit}
                    className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white 
                               rounded-xl text-base font-semibold shadow-lg transition"
                  >
                    Confirm Booking
                  </button>
                </div>
              ) : (
                <motion.div
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="flex flex-col items-center justify-center h-full mt-16"
                >
                  <div className="w-20 h-20 bg-green-500 rounded-full 
                                  flex items-center justify-center shadow-lg">
                    <svg
                      width="45"
                      height="45"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="white"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>

                  <h3 className="text-2xl font-bold text-green-600 mt-4">
                    Booking Confirmed!
                  </h3>
                  <p className="text-gray-600 mt-2 text-sm">
                    We will contact you shortly.
                  </p>
                </motion.div>
              )}

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
