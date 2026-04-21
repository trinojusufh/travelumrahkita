import { useEffect, useState } from "react";
import { MessageCircle, ArrowUp } from "lucide-react";

export default function GlobalCTA() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* 💬 FLOATING WHATSAPP CTA */}
      <a
        href="https://wa.me/628xxxxxxxxxx?text=Halo%20saya%20ingin%20konsultasi%20umroh"
        target="_blank"
        className="fixed bottom-6 right-6 z-50 group"
      >
        {/* glow effect */}
        <div className="absolute inset-0 rounded-full bg-green-400 blur-xl opacity-40 group-hover:opacity-60 animate-pulse" />

        {/* button */}
        <div className="relative bg-green-500 text-white p-4 rounded-full shadow-lg hover:scale-110 transition">
          <MessageCircle />
        </div>
      </a>

      {/* ⬆ SCROLL TO TOP */}
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-24 right-6 z-50 group"
        >
          {/* glow */}
          <div className="absolute inset-0 rounded-full bg-blue-400 blur-xl opacity-40 group-hover:opacity-60 animate-pulse" />

          {/* button */}
          <div className="relative bg-blue-600 text-white p-3 rounded-full shadow-lg hover:scale-110 transition">
            <ArrowUp />
          </div>
        </button>
      )}
    </>
  );
}