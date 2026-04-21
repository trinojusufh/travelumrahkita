import { useEffect, useState } from "react";

const slides = [
  { type: "image", src: "/image/download1.jpg" },
  { type: "video", src: "/image/download1.mp4" },
  { type: "video", src: "/image/download2.mp4" },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000); // video butuh waktu lebih lama

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen overflow-hidden" id="home">

      {/* Background Slider */}
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
        >
          {slide.type === "image" ? (
            <div
              className="w-full h-full bg-cover bg-center"
              style={{
                backgroundImage: `url(${slide.src})`,
              }}
            />
          ) : (
            <video
              className="w-full h-full object-cover"
              src={slide.src}
              autoPlay
              muted
              loop
              playsInline
            />
          )}
        </div>
      ))}

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-6 text-white">

        {/* Badge */}
        <div className="bg-white/20 backdrop-blur px-4 py-1 rounded-full text-sm mb-4">
          🔥 Promo Umroh 2026 Dibuka
        </div>

        {/* Headline */}
        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          Berangkat Umroh Lebih Mudah
          <br />
          <span className="text-primary">
            Mulai 29 Jutaan ✨
          </span>
        </h1>

        {/* Sub */}
        <p className="mt-6 max-w-xl text-gray-200">
          Gak perlu ribet. Kami dampingi dari pendaftaran sampai pulang.
          Nyaman, aman, dan terpercaya.
        </p>

        {/* CTA */}
        <div className="flex gap-4 mt-8 flex-wrap justify-center">
          <a
            href="#paket"
            className="bg-primary text-white px-6 py-3 rounded-xl shadow hover:scale-105 transition"
          >
            Lihat Paket
          </a>

          <a
            href="https://wa.me/628xxxxxxxxxx?text=Saya ingin konsultasi umroh"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-black px-6 py-3 rounded-xl hover:scale-105 transition font-medium"
          >
            Chat Sekarang
          </a>
        </div>

        {/* Indicator */}
        <div className="flex gap-2 mt-6">
          {slides.map((_, i) => (
            <div
              key={i}
              className={`w-3 h-3 rounded-full ${
                i === current ? "bg-white" : "bg-white/40"
              }`}
            />
          ))}
        </div>

        {/* Urgency */}
        <p className="mt-4 text-sm text-yellow-300">
          ⚠️ Slot terbatas • Banyak jadwal sudah penuh
        </p>
      </div>
    </section>
  );
}