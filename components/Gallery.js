import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export default function Gallery() {
  const images = [
    "/image/gl1 (1).jpg",
    "/image/gl1 (2).jpg",
    "/image/gl1 (3).jpg",
    "/image/gl1 (4).jpg",
    "/image/gl1 (5).jpg",
    "/image/gl1 (6).jpg",
  ];

  const [active, setActive] = useState(null);

  const open = (i) => setActive(i);
  const close = () => setActive(null);

  const prev = () =>
    setActive((p) => (p === 0 ? images.length - 1 : p - 1));

  const next = () =>
    setActive((p) => (p === images.length - 1 ? 0 : p + 1));

  return (
    <section className="relative py-28 overflow-hidden" id="galeri">

      {/* 🌊 BACKGROUND */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-100 via-blue-50 to-white" />

      {/* 🌀 SPIRAL */}
      <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 800 800">
        <defs>
          <radialGradient id="grad">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>

        <circle cx="400" cy="400" r="300" stroke="url(#grad)" strokeWidth="2" fill="none" />
        <circle cx="400" cy="400" r="200" stroke="url(#grad)" strokeWidth="2" fill="none" />
      </svg>

      {/* TITLE */}
      <div className="relative z-10 text-center px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-primary">
          Galeri Perjalanan Jamaah
        </h2>
        <p className="text-gray-500 mt-3">
          Dokumentasi ibadah & momen suci di Tanah Suci
        </p>
      </div>

      {/* TIMELINE / ROPE GALLERY */}
      <div className="relative z-10 mt-16 max-w-6xl mx-auto px-6">

        {/* rope line vertical */}
        <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-blue-300/40 -translate-x-1/2" />

        <div className="space-y-16">

          {images.map((src, i) => (
            <div
              key={i}
              className={`relative flex items-center ${
                i % 2 === 0 ? "justify-start" : "justify-end"
              }`}
            >

              {/* connector dot */}
              <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 bg-blue-400 rounded-full shadow-md z-10" />

              {/* IMAGE CARD */}
              <div
                onClick={() => open(i)}
                className="w-[85%] md:w-[45%] cursor-pointer group"
              >
                <div className="relative bg-white p-2 rounded-2xl shadow-xl border border-white/60">

                  {/* rope effect small hook */}
                  <div className="absolute -top-3 left-6 w-10 h-1 bg-blue-300/60 rounded-full" />

                  <img
                    src={src}
                    className="w-full h-64 object-cover rounded-xl group-hover:scale-105 transition duration-500"
                  />

                  {/* label */}
                  <div className="mt-2 text-xs text-gray-600">
                    📸 Dokumentasi Jamaah Umroh
                  </div>

                </div>
              </div>

            </div>
          ))}

        </div>
      </div>

      {/* LIGHTBOX */}
      {active !== null && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur flex items-center justify-center">

          <button onClick={close} className="absolute top-5 right-5 text-white">
            <X size={32} />
          </button>

          <button onClick={prev} className="absolute left-5 text-white">
            <ChevronLeft size={40} />
          </button>

          <img
            src={images[active]}
            className="max-h-[80vh] max-w-[90vw] rounded-2xl shadow-2xl"
          />

          <button onClick={next} className="absolute right-5 text-white">
            <ChevronRight size={40} />
          </button>

          <div className="absolute bottom-5 text-white text-sm opacity-70">
            {active + 1} / {images.length}
          </div>

        </div>
      )}
    </section>
  );
}