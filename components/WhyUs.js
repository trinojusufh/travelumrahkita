import { motion } from "framer-motion";

export default function WhyUs() {
  const items = [
    {
      title: "Legalitas Resmi Kemenag",
      desc: "Travel berizin resmi & terpercaya untuk ibadah Anda.",
      icon: "🕌",
    },
    {
      title: "Jadwal Keberangkatan Jelas",
      desc: "Semua jadwal transparan tanpa penundaan.",
      icon: "📅",
    },
    {
      title: "Hotel Dekat Masjid",
      desc: "Akses mudah ke Masjidil Haram & Nabawi.",
      icon: "🏨",
    },
    {
      title: "Harga Transparan",
      desc: "Tanpa biaya tersembunyi, semua jelas.",
      icon: "💰",
    },
    {
      title: "Cicilan Mudah",
      desc: "Bisa berangkat dulu, bayar ringan.",
      icon: "📊",
    },
  ];

  return (
    <section className="relative py-28 bg-gradient-to-b from-blue-50 via-white to-blue-50 overflow-hidden">

      {/* soft background glow */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-blue-300/20 blur-3xl rounded-full" />

      {/* HEADER */}
      <div className="text-center max-w-2xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold text-primary"
        >
          Kenapa Pilih Kami
        </motion.h2>

        <p className="text-gray-600 mt-3">
          Travel umroh & haji amanah, resmi, dan berpengalaman
        </p>
      </div>

      {/* GRID */}
      <div className="max-w-5xl mx-auto px-6 mt-14 grid md:grid-cols-2 gap-5">

        {items.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="flex items-start gap-4 bg-white rounded-xl p-5 shadow-sm hover:shadow-lg transition"
          >
            {/* icon */}
            <div className="text-3xl">{item.icon}</div>

            {/* content */}
            <div>
              <h4 className="font-semibold text-gray-800">
                {item.title}
              </h4>
              <p className="text-sm text-gray-500 mt-1">
                {item.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}