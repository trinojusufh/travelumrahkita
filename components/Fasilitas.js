import { motion } from "framer-motion";

export default function Facilities() {
  const data = [
    {
      title: "Asuransi Full Protection",
      desc: "Perlindungan perjalanan + risiko ibadah hingga kembali ke Indonesia.",
      icon: "🛡️",
      highlight: "100% Aman",
    },
    {
      title: "Layanan Kesehatan 24/7",
      desc: "Tim medis standby selama di Makkah & Madinah.",
      icon: "🏥",
      highlight: "Siaga Full Time",
    },
    {
      title: "Transport VIP AC",
      desc: "Bus eksklusif, nyaman, tidak campur dengan rombongan lain.",
      icon: "🚌",
      highlight: "Kelas Premium",
    },
    {
      title: "Hotel Dekat Masjid",
      desc: "Walking distance ke Masjidil Haram & Nabawi.",
      icon: "🏨",
      highlight: "50–300m",
    },
    {
      title: "Makan 3x Halal",
      desc: "Menu Indonesia + Arab, higienis & terjamin.",
      icon: "🍽️",
      highlight: "Full Meal",
    },
    {
      title: "Bimbingan Ustadz",
      desc: "Muthawif berpengalaman + pendampingan ibadah lengkap.",
      icon: "🕌",
      highlight: "Sertified Guide",
    },
  ];

  return (
    <section id="fasilitas" className="relative py-28 overflow-hidden bg-gradient-to-b from-blue-200 via-blue-100 to-white">

      {/* 🌈 SOFT PREMIUM GLOW */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-cyan-300/30 blur-3xl rounded-full" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-400/20 blur-3xl rounded-full" />

      {/* ⭐ FLOATING STARS */}
      <div className="absolute top-20 left-10 text-yellow-300 text-2xl animate-pulse">⭐</div>
      <div className="absolute top-40 right-20 text-yellow-300 text-xl animate-bounce">⭐</div>
      <div className="absolute bottom-20 left-1/3 text-yellow-300 text-3xl animate-pulse">⭐</div>

      {/* TITLE */}
      <div className="relative z-10 text-center max-w-2xl mx-auto px-6">
        <h2 className="text-3xl md:text-5xl font-bold text-primary">
          Fasilitas Premium Berstandar Tinggi
        </h2>

        <p className="text-gray-600 mt-3">
          Semua layanan kami dirancang untuk kenyamanan & ketenangan ibadah Anda
        </p>

        {/* trust badge */}
        <div className="mt-4 inline-flex items-center gap-2 bg-white/70 backdrop-blur px-4 py-2 rounded-full shadow">
          ⭐ 4.9/5 Rating Jamaah • 1000+ Keberangkatan
        </div>
      </div>

      {/* GRID */}
      <div className="relative z-10 mt-16 max-w-6xl mx-auto px-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {data.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="group relative rounded-2xl p-6 bg-white/60 backdrop-blur-xl border border-white/40 shadow-lg hover:shadow-2xl transition overflow-hidden"
          >

            {/* glow orb */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-300/30 rounded-full blur-2xl group-hover:scale-125 transition" />

            {/* header */}
            <div className="flex items-center justify-between">
              <div className="text-4xl">{item.icon}</div>

              <span className="text-xs bg-blue-100 text-blue-600 px-3 py-1 rounded-full">
                {item.highlight}
              </span>
            </div>

            {/* title */}
            <h3 className="mt-4 text-lg font-semibold text-gray-800">
              {item.title}
            </h3>

            {/* desc */}
            <p className="mt-2 text-sm text-gray-500 leading-relaxed">
              {item.desc}
            </p>

          </motion.div>
        ))}

      </div>

      {/* 🔵 CONNECTED GLOW LINES (lebih jelas & modern) */}
      <svg className="absolute inset-0 w-full h-full opacity-20">
        <defs>
          <linearGradient id="lineGlow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="100%" stopColor="#22D3EE" />
          </linearGradient>
        </defs>

        <path d="M100 200 L400 300 L700 180 L1000 350"
          stroke="url(#lineGlow)"
          strokeWidth="2"
          fill="none"
        />
        <path d="M200 500 L500 420 L800 520"
          stroke="url(#lineGlow)"
          strokeWidth="2"
          fill="none"
        />
      </svg>

    </section>
  );
}