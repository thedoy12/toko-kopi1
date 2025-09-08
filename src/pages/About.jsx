"use client";
import { motion } from "framer-motion";

export default function About() {
  return (
    <>
      {/* Bagian Sampul */}
      <section className="relative flex items-center justify-center h-[50vh] bg-center bg-cover font-poppins">
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* Kopi text bg */}
        <motion.img
          src="/textbg.png"
          alt="Background Teks Kopi"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 0.1, y: 0 }}
          transition={{ duration: 1 }}
          className="absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 w-[500px]"
        />

        {/* Kopi di kanan */}
        <motion.img
          src="/kopi2.png"
          alt="Biji Kopi"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 0.9, x: 0 }}
          transition={{ duration: 1.2 }}
          className="absolute right-3 top-1/2 -translate-y-1/2 w-60"
        />

        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between max-w-5xl mx-auto px-6 pt-1">
          {/* Teks di kiri */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="text-white max-w-md mb-8 md:mb-0"
          >
            <h1 className="text-4xl md:text-5xl font-playfair font-bold mb-4">
              Nikmati Secangkir Yang Penuh Rasa
            </h1>
            <p className="text-lg md:text-xl">
              Buat Hari Anda Menjadi Lebih Menyenangkan
            </p>
          </motion.div>

          {/* Gambar latte di kanan */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1, type: "spring" }}
            className="w-64 h-64 rounded-full overflow-hidden animate-spin-slow"
          >
            <img
              src="/latte.png"
              alt="Latte Art"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Bagian Menu */}
      <section className="bg-[#808080] py-16 font-poppins">
        <div className="max-w-6xl mx-auto px-6">
          {/* Judul */}
          <motion.h2
            initial={{ opacity: 0, y: -40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-3xl font-playfair font-bold text-center text-white mb-12"
          >
            Menu Kami
          </motion.h2>

          {/* Grid Menu */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {[
              {
                title: "Cappuccino",
                desc: "30% espresso, 40% susu, 30% foam",
                price: "Rp 25.000",
                img: "/cappucino.png",
              },
              {
                title: "Latte",
                desc: "30% espresso, 70% susu hangat",
                price: "Rp 28.000",
                img: "/latte.png",
              },
              {
                title: "Mocha",
                desc: "Espresso, cokelat, susu hangat",
                price: "Rp 30.000",
                img: "/moka.png",
              },
              {
                title: "Americano",
                desc: "Espresso dengan air panas",
                price: "Rp 22.000",
                img: "/coffee-menu/americano.png",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: i * 0.2 }}
                viewport={{ once: true }}
                className="bg-[#4a3327] rounded-2xl shadow-lg p-6 text-center text-white hover:scale-105 transition"
              >
                <div className="bg-[#afb1c5] rounded-2xl shadow-lg p-2 w-40 h-40 mx-auto flex items-center justify-center mb-4">
                  <img
                    src={item.img}
                    alt={`Menu ${item.title}`}
                    className="w-32 h-32 object-contain"
                  />
                </div>
                <h3 className="text-xl font-playfair font-semibold mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-200 mb-4">{item.desc}</p>
                <span className="text-lg font-bold">{item.price}</span>
              </motion.div>
            ))}
          </div>

          {/* Tombol */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="w-full flex justify-center mt-10"
          >
            <a
              href="/menu"
              className="bg-white text-[#4a3327] font-semibold px-6 py-3 rounded-full shadow-lg hover:bg-[#4a3327] hover:text-white transition"
            >
              Our Menu
            </a>
          </motion.div>
        </div>
      </section>

      {/* Tentang Singkat */}
      <section className="relative bg-[#808080] py-20 overflow-hidden font-poppins">
        <motion.img
          src="/bg2.png"
          alt="Biji Kopi Background"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 0.8, y: 0 }}
          transition={{ duration: 1 }}
          className="absolute right-0 top-40 -translate-y-1/2 w-[300px] rotate-[70deg] opacity-20 pointer-events-none z-10"
        />

        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          {/* Gambar */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <img
              src="/tentang-barista.png"
              alt="Barista Coffee Haven"
              className="rounded-2xl max-h-96 object-cover"
            />
          </motion.div>

          {/* Teks */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-center md:text-left z-30"
          >
            <h2 className="text-3xl font-playfair font-bold mb-6 text-white">
              Tentang Kami
            </h2>
            <p className="text-lg text-white mb-8">
              Coffee Haven berdiri dari cinta pada secangkir kopi hangat yang
              bisa menyatukan banyak cerita. Kami menghadirkan kopi terbaik dari
              biji pilihan lokal dengan racikan barista penuh dedikasi.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Promo & Lokasi */}
      <section className="bg-[#808080] py-20 font-poppins">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          {/* Promo */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl text-white font-playfair font-bold mb-6">
              Promo Spesial
            </h2>
            <div className="bg-[#e6d5c3] rounded-2xl shadow-lg p-8">
              <h3 className="text-xl font-semibold mb-2">Diskon Mingguan</h3>
              <p className="mb-4">
                Nikmati <span className="font-bold">diskon 20%</span> untuk
                setiap pembelian Cappuccino setiap hari Senin!
              </p>
              <h3 className="text-xl font-semibold mb-2">Seasonal Drink</h3>
              <p>Cobain Pumpkin Spice Latte, hanya tersedia bulan ini 🍂</p>
            </div>
          </motion.div>

          {/* Lokasi */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl text-white font-playfair font-bold mb-6">
              Lokasi & Jam Buka
            </h2>
            <div className="rounded-2xl overflow-hidden shadow-lg mb-4">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18..."
                width="100%"
                height="250"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                title="Lokasi Coffee Haven"
              ></iframe>
            </div>
            <div className="text-white">
              <p className="mb-2">
                <span className="font-semibold">Jam Buka:</span> 08.00 - 22.00 WIB
              </p>
              <p className="mb-2">
                <span className="font-semibold">WhatsApp:</span>{" "}
                <a
                  href="https://wa.me/6281234567890"
                  className="text-white hover:underline"
                >
                  +62 812-3456-7890
                </a>
              </p>
              <p>
                <span className="font-semibold">Instagram:</span>{" "}
                <a
                  href="https://instagram.com/coffeehaven"
                  className="text-white hover:underline"
                >
                  @coffeehaven
                </a>
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
