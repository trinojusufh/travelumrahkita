import { useState, useEffect, useRef } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  const indicatorRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // scroll spy (stable)
  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        root: null,
        rootMargin: "-35% 0px -60% 0px",
        threshold: 0.1,
      }
    );

    sections.forEach((sec) => observer.observe(sec));

    return () => sections.forEach((sec) => observer.unobserve(sec));
  }, []);

  const menu = [
    { id: "home", label: "Beranda" },
    { id: "paket", label: "Paket" },
    { id: "tentang", label: "Tentang" },
    { id: "fasilitas", label: "Fasilitas" },
    { id: "testimoni", label: "Testimoni" },
    { id: "galeri", label: "Galeri" },
    { id: "faq", label: "FAQ" },
  ];

  const moveIndicator = (e) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();

    if (indicatorRef.current) {
      indicatorRef.current.style.width = rect.width + "px";
      indicatorRef.current.style.transform = `translateX(${el.offsetLeft}px)`;
    }
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/70 backdrop-blur-xl shadow-md py-2"
          : "bg-transparent py-4"
      }`}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 relative">

        {/* LOGO */}
        <div className="font-bold text-primary text-lg tracking-wide">
           Umroh Travel
        </div>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex relative items-center gap-8 font-medium">

          {/* sliding indicator */}
          <div
            ref={indicatorRef}
            className="absolute bottom-0 h-[2px] bg-primary transition-all duration-500 ease-out rounded-full"
          />

          {menu.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onMouseEnter={moveIndicator}
              className={`relative px-1 py-2 transition-colors duration-300 ${
                active === item.id
                  ? "text-primary font-semibold"
                  : "text-gray-600 hover:text-primary"
              }`}
            >
              {item.label}
            </a>
          ))}

          {/* CTA */}
          <a
            href="https://wa.me/6282821918282?text=Saya tertarik paket umroh"
            target="_blank"
            className="ml-6 bg-primary text-white px-5 py-2 rounded-full shadow hover:scale-105 active:scale-95 transition"
          >
            Konsultasi
          </a>
        </div>

        {/* MOBILE BUTTON */}
        <button
          className="md:hidden text-2xl text-gray-800"
          onClick={() => setOpen(!open)}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`md:hidden bg-white/90 backdrop-blur px-6 overflow-hidden transition-all duration-300 ${
          open ? "max-h-96 py-4" : "max-h-0"
        }`}
      >
        {menu.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="block py-2 text-gray-700 hover:text-primary transition"
          >
            {item.label}
          </a>
        ))}

        <a
          href="https://wa.me/628xxxxxxxxxx"
          className="block mt-4 bg-primary text-white text-center py-3 rounded-xl shadow"
        >
          Konsultasi Gratis
        </a>
      </div>
    </nav>
  );
}