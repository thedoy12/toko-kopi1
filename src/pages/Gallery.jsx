"use client";
import { motion } from "framer-motion";

export default function galeri() {
  const images = [
    { src: "/galeri/latte-art.png", alt: "Latte Art" },
    { src: "/coffee-menu/espresso.png", alt: "Espresso" },
    { src: "/coffee-menu/cap.png", alt: "Cappuccino" },
    { src: "/galeri/moka.png", alt: "Mocha" },
    { src: "/galeri/eskopi2.png", alt: "Iced Coffee" },
    { src: "/galeri/interior.png", alt: "Cafe Interior" },
    { src: "/galeri/beans.png", alt: "Coffee Beans" },
    { src: "/galeri/barista.png", alt: "Barista" },
    { src: "/galeri/v60.png", alt: "Cold Brew" },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-b from-[#808080] to-[#f5ebe0] px-6 py-16 font-poppins">
      {/* Judul */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-[#4b2e2e]">Galeri Kedai Kami ☕✨</h1>
        <p className="text-gray-600 mt-2">Kumpulan momen seru, lucu, dan estetik dari outlet kami</p>
      </div>

      {/* Grid Galeri */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
        {images.map((img, i) => (
          <motion.div
            key={i}
            className={`overflow-hidden rounded-2xl shadow-lg cursor-pointer relative group ${
              i % 5 === 0 ? "md:col-span-2 row-span-2" : ""
            }`}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            viewport={{ once: true }}
          >
            <motion.img
              src={img.src}
              alt={img.alt}
              className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
              whileHover={{ rotate: i % 2 === 0 ? 2 : -2 }}
            />
            {/* Overlay lucu */}
            <motion.div
              className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-lg font-semibold transition"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
            >
              {img.alt} 😍
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
