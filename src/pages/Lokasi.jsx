"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Location() {
  const outlets = [
    {
      city: "Jakarta",
      address: "Jl. Sudirman No. 45, Jakarta Pusat",
      map: "https://www.google.com/maps/embed?...",
      img: "/outlet/outlet1.png",
    },
    {
      city: "Bandung",
      address: "Jl. Braga No. 10, Bandung",
      map: "https://www.google.com/maps/embed?...",
      img: "/outlet/outlet2.png",
    },
    {
      city: "Bekasi",
      address: "Jl. Ahmad Yani No. 21, Bekasi",
      map: "https://www.google.com/maps/embed?...",
      img: "/outlet/outlet3.png",
    },
    {
      city: "Bogor",
      address: "Jl. Pajajaran No. 99, Bogor",
      map: "https://www.google.com/maps/embed?...",
      img: "/outlet/outlet4.png",
    },
    {
      city: "Depok",
      address: "Jl. Margonda Raya No. 100, Depok",
      map: "https://www.google.com/maps/embed?...",
      img: "/outlet/outlet5.png",
    },
    {
      city: "Tangerang",
      address: "Jl. Boulevard Gading Serpong, Tangerang",
      map: "https://www.google.com/maps/embed?...",
      img: "/outlet/outlet6.png",
    },
  ];

  const [index, setIndex] = useState(0);

  const nextSlide = () => setIndex((prev) => (prev + 1) % outlets.length);
  const prevSlide = () => setIndex((prev) => (prev - 1 + outlets.length) % outlets.length);

  return (
    <section className="min-h-screen bg-gradient-to-b from-[#808080] to-gray-200 px-6 py-12 font-poppins flex flex-col items-center">
      <h1 className="text-4xl font-bold text-[#4b2e2e] mb-4">Lokasi Outlet Kami</h1>
      <p className="text-gray-600 mb-10 text-center">
        Temukan kedai kopi kami di berbagai kota besar
      </p>

      <div className="relative w-full max-w-5xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ x: 200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -200, opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col md:flex-row gap-6"
          >
            {/* Gambar */}
            <motion.img
              src={outlets[index].img}
              alt={outlets[index].city}
              className="w-full md:w-1/2 h-64 md:h-[400px] object-contain"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.4 }}
            />

            {/* Info + Map */}
            <div className="flex flex-col justify-between md:w-1/2">
              <div>
                <h2 className="text-2xl font-bold text-[#4b2e2e]">{outlets[index].city}</h2>
                <p className="text-gray-600 mt-2">{outlets[index].address}</p>
              </div>
              <div className="mt-4">
                <iframe
                  src={outlets[index].map}
                  width="100%"
                  height="220"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  className="rounded-xl"
                ></iframe>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Tombol Navigasi */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-[#4b2e2e] text-white px-4 py-2 rounded-full shadow-lg hover:bg-[#6b3e3e] transition"
        >
          ‹
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-[#4b2e2e] text-white px-4 py-2 rounded-full shadow-lg hover:bg-[#6b3e3e] transition"
        >
          ›
        </button>
      </div>

      {/* Indikator Bulat */}
      <div className="flex gap-2 mt-6">
        {outlets.map((_, i) => (
          <div
            key={i}
            className={`w-3 h-3 rounded-full transition-all ${
              i === index ? "bg-[#4b2e2e] scale-110" : "bg-gray-300"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
