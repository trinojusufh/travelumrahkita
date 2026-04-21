export default function FAQ() {
  const faqs = [
    {
      q: "Apakah travel ini resmi?",
      a: "Ya, kami terdaftar resmi di Kementerian Agama (Kemenag).",
    },
    {
      q: "Bisa cicilan?",
      a: "Bisa, tersedia DP ringan dan cicilan fleksibel.",
    },
    {
      q: "Berangkat dari mana saja?",
      a: "Kami melayani Jakarta, Bandung, Surabaya, dan kota lainnya.",
    },
    {
      q: "Apakah ada pembimbing?",
      a: "Ya, setiap rombongan didampingi muthawif berpengalaman.",
    },
  ];

  return (
    <section
      id="faq"
      className="relative py-28 overflow-hidden bg-gradient-to-b from-blue-50 via-blue-100 to-blue-200"
    >

      {/* 🌤 CLOUD BACKGROUND */}
      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute top-10 left-10 w-52 h-24 bg-white/40 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-24 right-10 w-64 h-28 bg-white/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 left-1/3 w-72 h-32 bg-white/20 rounded-full blur-3xl animate-pulse" />
      </div>

      {/* 🐫 DESERT LAYER (SUBTLE) */}
      <img
        src="/image/unta.png"
        alt="camel"
        className="absolute bottom-0 right-6 w-44 md:w-60 opacity-80"
      />

      {/* TITLE */}
      <div className="text-center max-w-2xl mx-auto px-6 relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold text-primary">
          Frequently Asked Questions
        </h2>
        <p className="text-gray-600 mt-3">
          Semua yang perlu kamu tahu sebelum berangkat ke Baitullah
        </p>
      </div>

      {/* CHAT AREA */}
      <div className="mt-16 max-w-5xl mx-auto px-6 relative z-10">

        <div className="grid md:grid-cols-2 gap-6">

          {faqs.map((item, i) => (
            <div key={i} className="relative">

              {/* CLOUD CONTAINER */}
              <div className="relative bg-white/30 backdrop-blur-xl border border-white/40 rounded-[2rem] p-6 shadow-lg">

                {/* cloud decoration */}
                <div className="absolute -top-4 -left-4 w-10 h-10 bg-white/60 rounded-full blur-xl" />
                <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-white/50 rounded-full blur-xl" />

                {/* QUESTION */}
                <div className="flex justify-end">
                  <div className="bg-primary text-white px-4 py-2 rounded-2xl rounded-br-none text-sm shadow">
                    ❓ {item.q}
                  </div>
                </div>

                {/* ANSWER */}
                <div className="flex justify-start mt-4">
                  <div className="bg-white/80 text-gray-700 px-4 py-3 rounded-2xl rounded-bl-none text-sm shadow max-w-[90%]">
                    💬 {item.a}
                  </div>
                </div>

              </div>

            </div>
          ))}

        </div>
      </div>

    </section>
  );
}