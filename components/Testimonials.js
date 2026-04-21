import { useEffect, useState } from "react";

export default function Testimonials() {
  const data = [
    {
      name: "Ahmad Fauzi",
      city: "Bandung",
      text: "Alhamdulillah pelayanan sangat memuaskan, hotel dekat Masjid dan pembimbing sangat membantu.",
      avatar: "https://i.pravatar.cc/100?img=1",
      rating: 5,
    },
    {
      name: "Siti Rahma",
      city: "Jakarta",
      text: "Perjalanan sangat nyaman, dari awal sampai pulang semua diurus dengan baik.",
      avatar: "https://i.pravatar.cc/100?img=2",
      rating: 5,
    },
    {
      name: "Budi Santoso",
      city: "Surabaya",
      text: "Pertama kali umroh jadi tenang karena dibimbing dengan sangat detail.",
      avatar: "https://i.pravatar.cc/100?img=3",
      rating: 5,
    },
    {
      name: "Nur Aisyah",
      city: "Bekasi",
      text: "Travel sangat amanah, komunikasi cepat dan jelas.",
      avatar: "https://i.pravatar.cc/100?img=4",
      rating: 5,
    },
    {
      name: "Hendra Wijaya",
      city: "Medan",
      text: "Pelayanan luar biasa, semua sesuai jadwal tanpa kendala.",
      avatar: "https://i.pravatar.cc/100?img=5",
      rating: 5,
    },
    {
      name: "Dewi Lestari",
      city: "Yogyakarta",
      text: "Hotel sangat dekat Masjid, sangat memudahkan ibadah.",
      avatar: "https://i.pravatar.cc/100?img=6",
      rating: 5,
    },
    {
      name: "Rizky Maulana",
      city: "Bogor",
      text: "Proses pendaftaran mudah dan dibantu sampai berangkat.",
      avatar: "https://i.pravatar.cc/100?img=7",
      rating: 5,
    },
    {
      name: "Sulastri",
      city: "Semarang",
      text: "Alhamdulillah sangat puas dengan pelayanan travel ini.",
      avatar: "https://i.pravatar.cc/100?img=8",
      rating: 5,
    },
    {
      name: "Fajar Ramadhan",
      city: "Depok",
      text: "Harga sesuai, fasilitas bagus, sangat direkomendasikan.",
      avatar: "https://i.pravatar.cc/100?img=9",
      rating: 5,
    },
    {
      name: "Indah Permata",
      city: "Palembang",
      text: "Sangat membantu dari awal sampai akhir perjalanan.",
      avatar: "https://i.pravatar.cc/100?img=10",
      rating: 5,
    },
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % data.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const item = data[current];

  return (
    <section className="py-24 px-6 bg-gradient-to-b from-white to-blue-50 text-center relative overflow-hidden" id="testimoni">

      {/* Glow background */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-blue-300/20 blur-3xl rounded-full" />

      {/* Title */}
      <h2 className="text-3xl md:text-4xl font-bold text-primary">
        Testimoni Jamaah
      </h2>

      <p className="text-gray-600 mt-3">
        Pengalaman nyata dari jamaah yang sudah berangkat
      </p>

      {/* Card */}
      <div className="mt-14 max-w-2xl mx-auto bg-white shadow-xl rounded-2xl p-8 relative transition-all duration-500">

        {/* Stars */}
        <div className="flex justify-center gap-1 text-yellow-400 text-xl mb-4">
          {"★★★★★".split("").map((s, i) => (
            <span key={i}>{s}</span>
          ))}
        </div>

        {/* Text */}
        <p className="text-gray-600 italic leading-relaxed">
          “{item.text}”
        </p>

        {/* Avatar */}
        <div className="flex flex-col items-center mt-6">
          <img
            src={item.avatar}
            className="w-16 h-16 rounded-full border-4 border-blue-100"
          />
          <h4 className="font-semibold mt-2">{item.name}</h4>
          <p className="text-sm text-gray-500">{item.city}</p>
        </div>
      </div>

      {/* Indicators */}
      <div className="flex justify-center gap-2 mt-6">
        {data.map((_, i) => (
          <div
            key={i}
            className={`w-2.5 h-2.5 rounded-full transition ${
              i === current ? "bg-primary w-6" : "bg-gray-300"
            }`}
          />
        ))}
      </div>
    </section>
  );
}