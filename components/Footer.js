export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-800 text-white pt-16 pb-8 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-10">

        {/* Brand */}
        <div>
          <h2 className="text-xl font-bold text-primary">
            Umroh Travel
          </h2>
          <p className="mt-4 text-gray-400 text-sm">
            Travel Umroh & Haji resmi dengan pelayanan amanah,
            profesional, dan berpengalaman.
          </p>

          {/* Trust Badge */}
          <div className="mt-4 text-sm text-gray-400">
            ✔ Terdaftar Kemenag <br />
            ✔ 1000+ Jamaah <br />
            ✔ Pembimbing Bersertifikat
          </div>
        </div>

        {/* Menu */}
        <div>
          <h3 className="font-semibold mb-4">Menu</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li><a href="#paket" className="hover:text-white">Paket</a></li>
            <li><a href="#tentang" className="hover:text-white">Tentang</a></li>
            <li><a href="#faq" className="hover:text-white">FAQ</a></li>
          </ul>
        </div>

        {/* Kontak */}
        <div>
          <h3 className="font-semibold mb-4">Kontak</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li>📍 Jakarta / Bandung</li>
            <li>📞 0812-xxxx-xxxx</li>
            <li>✉️ info@umrohtravel.com</li>
          </ul>

          <a
            href="https://wa.me/628xxxxxxxxxx"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block bg-primary text-white px-5 py-2 rounded-lg shadow hover:scale-105 transition"
          >
            WhatsApp
          </a>
        </div>

        {/* Google Maps */}
        <div>
          <h3 className="font-semibold mb-4">Lokasi Kantor</h3>

          <div className="rounded-xl overflow-hidden border border-gray-700">
            <iframe
              src="https://www.google.com/maps?q=Jakarta&output=embed"
              width="100%"
              height="200"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>

          <p className="text-xs text-gray-400 mt-2">
            Kantor pusat kami siap melayani Anda.
          </p>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-500 text-sm">
        © 2026 Umroh Travel. All rights reserved.
      </div>
    </footer>
  );
}