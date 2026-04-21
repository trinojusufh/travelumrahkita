import { motion } from "framer-motion";

export default function Packages() {
  const data = [
    {
      title: "Umroh Reguler",
      hari: "9 Hari",
      harga: "Rp29 juta",
      badge: "BEST",
      desc: "Paket hemat dengan fasilitas nyaman & pembimbing berpengalaman.",
    },
    {
      title: "Umroh VIP",
      hari: "12 Hari",
      harga: "Rp39 juta",
      badge: "POPULER",
      desc: "Hotel dekat Masjidil Haram & pelayanan eksklusif.",
    },
    {
      title: "Haji Khusus",
      hari: "Porsi Cepat",
      harga: "Hubungi Kami",
      badge: "",
      desc: "Program haji khusus dengan pendampingan penuh.",
    },
  ];

  return (
    <section
      id="paket"
      className="relative py-24 px-6 overflow-hidden bg-gradient-to-b from-blue-50 to-white"
    >
      {/* Background Shape */}
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-blue-200 rounded-full blur-3xl opacity-40 animate-pulse" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-blue-300 rounded-full blur-3xl opacity-30 animate-pulse" />

      {/* Title */}
      <h2 className="text-3xl md:text-4xl font-bold text-primary text-center">
        ✨ Paket Umroh & Haji Pilihan
      </h2>
      <p className="text-gray-600 mt-4 text-center">
        Pilih paket terbaik sesuai kebutuhan ibadah Anda
      </p>

      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-8 mt-14 max-w-6xl mx-auto">
        {data.map((item, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -10, scale: 1.03 }}
            className="relative bg-white rounded-2xl shadow-lg p-6 border transition"
          >
            {/* Badge */}
            {item.badge && (
              <div className="absolute top-4 right-4 bg-primary text-white text-xs px-3 py-1 rounded-full">
                {item.badge}
              </div>
            )}

            {/* Icon */}
            <div className="text-3xl mb-4">✈️</div>

            {/* Title */}
            <h3 className="text-xl font-bold">{item.title}</h3>

            {/* Info */}
            <p className="text-gray-500 mt-2">{item.hari}</p>

            {/* Harga */}
            <p className="mt-3 text-primary text-2xl font-bold">
              {item.harga}
            </p>

            {/* Desc */}
            <p className="text-gray-600 mt-3 text-sm">
              {item.desc}
            </p>

            {/* Buttons */}
            <div className="flex gap-3 mt-6">

              <button className="flex-1 bg-primary text-white py-2 rounded-lg hover:scale-105 transition">
                Read More
              </button>

              <a
                href="https://wa.me/628xxxxxxxxxx?text=Saya tertarik paket umroh"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 border border-primary text-primary text-center py-2 rounded-lg hover:bg-primary hover:text-white transition"
              >
                Chat
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}