import { motion } from "framer-motion";

export default function About() {
  const features = [
    "Berizin Resmi Kemenag",
    "Berpengalaman Bertahun-tahun",
    "Ribuan Jamaah Terlayani",
    "Pembimbing Bersertifikat",
  ];

  return (
    <section
      id="tentang"
      className="relative py-28 overflow-hidden bg-gradient-to-b from-white via-blue-50 to-white"
    >

      {/* 🔵 DECORATIVE CIRCLES */}
      <div className="absolute -top-40 -left-40 w-[400px] h-[400px] bg-blue-200/40 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-300/30 rounded-full blur-3xl" />

      {/* CONTENT */}
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">

        {/* LEFT TEXT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >

          <h2 className="text-3xl md:text-4xl font-bold text-primary leading-tight">
            Travel Umroh Resmi & Amanah
          </h2>

          <p className="mt-6 text-gray-600 leading-relaxed">
            Kami telah memberangkatkan ribuan jamaah ke Tanah Suci dengan
            pelayanan profesional, aman, dan penuh pendampingan dari awal
            hingga kembali ke tanah air.
          </p>

          {/* FEATURES */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {features.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-3 bg-white/70 backdrop-blur px-4 py-3 rounded-xl shadow hover:shadow-md transition"
              >
                <span className="text-green-500 font-bold">✔</span>
                <span className="text-gray-700 text-sm">{item}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT VISUAL CARD */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative"
        >

          {/* MAIN CARD */}
          <div className="bg-white rounded-3xl shadow-2xl p-8 relative overflow-hidden">

            {/* circle accent inside */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-200 rounded-full blur-2xl" />

            <h3 className="text-xl font-bold text-gray-800">
              Kenapa Jamaah Memilih Kami?
            </h3>

            <p className="text-gray-500 mt-3 text-sm leading-relaxed">
              Kami fokus pada kenyamanan, keamanan, dan pengalaman ibadah
              yang tenang tanpa ribet.
            </p>

            {/* STATS */}
            <div className="grid grid-cols-2 gap-4 mt-8 text-center">

              <div className="bg-blue-50 rounded-xl p-4">
                <p className="text-2xl font-bold text-primary">1000+</p>
                <p className="text-xs text-gray-500">Jamaah</p>
              </div>

              <div className="bg-blue-50 rounded-xl p-4">
                <p className="text-2xl font-bold text-primary">10+</p>
                <p className="text-xs text-gray-500">Tahun Pengalaman</p>
              </div>

              <div className="bg-blue-50 rounded-xl p-4">
                <p className="text-2xl font-bold text-primary">100%</p>
                <p className="text-xs text-gray-500">Amanah</p>
              </div>

              <div className="bg-blue-50 rounded-xl p-4">
                <p className="text-2xl font-bold text-primary">24/7</p>
                <p className="text-xs text-gray-500">Support</p>
              </div>

            </div>
          </div>

        </motion.div>

      </div>
    </section>
  );
}