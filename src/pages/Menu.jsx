"use client";
import { useState } from "react";
import { motion } from "framer-motion";

export default function Menu() {
  const [category, setCategory] = useState("Coffee");

  const menuItems = [
    // Coffee
    { id: 1, name: "Espresso", desc: "Kopi hitam pekat dengan cita rasa kuat", price: "Rp 20.000", category: "Coffee", img: "/coffee-menu/espresso.png" },
    { id: 2, name: "Cappuccino", desc: "Kopi susu dengan busa lembut", price: "Rp 25.000", category: "Coffee", img: "/coffee-menu/cap.png" },
    { id: 3, name: "Latte", desc: "Kopi susu creamy dengan rasa halus", price: "Rp 28.000", category: "Coffee", img: "/coffee-menu/latte-menu.png" },
    { id: 4, name: "Caramel Machiato", desc: "Kopi susu creamy dengan rasa halus", price: "Rp 28.000", category: "Coffee", img: "/coffee-menu/caramel-machiato.png" },
    { id: 5, name: "Americano", desc: "Kopi susu creamy dengan rasa halus", price: "Rp 28.000", category: "Coffee", img: "/coffee-menu/americano.png" },
    // Non-Coffee
    { id: 6, name: "Matcha Latte", desc: "Teh hijau premium dengan susu", price: "Rp 30.000", category: "Non-Coffee", img: "/non_coffee-menu/matcha.png" },
    { id: 7, name: "Chocolate", desc: "Minuman coklat manis dan creamy", price: "Rp 27.000", category: "Non-Coffee", img: "/non_coffee-menu/chocolate.png" },
    { id: 8, name: "Red Velvet", desc: "Teh segar dengan perasan lemon", price: "Rp 18.000", category: "Non-Coffee", img: "/non_coffee-menu/red-velvet.png" },
    { id: 9, name: "Taro", desc: "Teh segar dengan perasan lemon", price: "Rp 18.000", category: "Non-Coffee", img: "/non_coffee-menu/taro.png" },

    // Food
    { id: 10, name: "Croissant", desc: "Roti panggang lembut dan gurih", price: "Rp 22.000", category: "Food", img: "/makan/croissant.png" },
    { id: 11, name: "Sandwich", desc: "Roti isi daging dan sayur segar", price: "Rp 35.000", category: "Food", img: "/makan/sandwich.png" },
    { id: 12, name: "French Fries", desc: "Kentang goreng renyah", price: "Rp 20.000", category: "Food", img: "/makan/kentang.png" },
  ];

  const categories = ["Coffee", "Non-Coffee", "Food"];

  return (
    <section className="min-h-screen bg-[#808080] px-6 py-12 font-poppins">
      <div className="text-center mb-10">
        <motion.h1 
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-[#4b2e2e]"
        >
          Our Menu
        </motion.h1>
        <p className="text-gray-600 mt-2">Nikmati minuman dan makanan terbaik kami</p>
      </div>

      {/* Kategori */}
      <div className="flex justify-center gap-4 mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-5 py-2 rounded-full font-medium transition-all duration-300
              ${category === cat ? "bg-[#4b2e2e] text-white shadow-lg" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid Menu */}
      <motion.div 
        layout
        className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto"
      >
        {menuItems
          .filter((item) => item.category === category)
          .map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.01 }}
              whileHover={{ scale: 1.03 }}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl overflow-hidden transition-all duration-300"
            >
              <img src={item.img} alt={item.name} className="w-full h-48 object-cover" />
              <div className="p-5">
                <h3 className="text-xl font-semibold text-[#4b2e2e]">{item.name}</h3>
                <p className="text-gray-600 text-sm mt-2">{item.desc}</p>
                <p className="text-[#4b2e2e] font-bold mt-3">{item.price}</p>
              </div>
            </motion.div>
          ))}
      </motion.div>
    </section>
  );
}
