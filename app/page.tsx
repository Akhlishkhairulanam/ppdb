"use client";

import React, { useEffect, useState, useRef } from "react";
import {
  ChevronDown,
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowRight,
  Menu,
  X,
} from "lucide-react";
import Link from "next/link";

// NOTE: I intentionally avoided external shadcn imports to prevent "Cannot find module" errors.
// This file defines small, accessible Button and Card primitives that match the look & feel.

function Button({
  children,
  className = "",
  ...props
}: {
  children: React.ReactNode;
  className?: string;
  [key: string]: any;
}) {
  return (
    <button
      {...props}
      className={
        "inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium shadow-sm transition duration-200 disabled:opacity-60 " +
        className
      }>
      {children}
    </button>
  );
}

function Card({
  children,
  className = "",
  ...props
}: {
  children: React.ReactNode;
  className?: string;
  [key: string]: any;
}) {
  return (
    <div
      {...props}
      className={
        "rounded-xl border border-transparent bg-white shadow-sm p-4 " +
        className
      }>
      {children}
    </div>
  );
}

export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeId, setActiveId] = useState("beranda");
  const sectionsRef = useRef<Record<string, HTMLElement | null>>({});

  const NAV_ITEMS = [
    { id: "beranda", label: "Beranda" },
    { id: "profil", label: "Profil" },
    { id: "program", label: "Program" },
    { id: "fasilitas", label: "Fasilitas" },
    { id: "ppdb", label: "PPDB" },
    { id: "kontak", label: "Kontak" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);

      // determine active section (simple approach based on offset)
      let current = "beranda";
      NAV_ITEMS.forEach((s) => {
        const el = document.getElementById(s.id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 96) {
          current = s.id;
        }
      });
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const headerOffset = 84; // approximate header height
    const elementPosition = el.getBoundingClientRect().top + window.scrollY;
    const offsetPosition = elementPosition - headerOffset;
    window.scrollTo({ top: offsetPosition, behavior: "smooth" });
  };

  const handleNavClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setIsMenuOpen(false);
    scrollTo(id);
  };

  return (
    <div className="min-h-screen scroll-smooth bg-background text-foreground">
      {/* NAVIGATION */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-200 ${
          isScrolled
            ? "bg-white/80 backdrop-blur-md shadow-sm"
            : "bg-transparent"
        }`}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-linear-to-br from-blue-600 to-sky-400 flex items-center justify-center">
              <span className="text-white font-bold">Img</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="font-bold text-blue-600">SD IT Baitul Ihsan</h1>
            </div>
          </div>

          {/* Desktop menu */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`text-sm font-medium transition duration-150 ${
                  activeId === item.id
                    ? "text-blue-600"
                    : "text-foreground/90 hover:text-blue-600"
                }`}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/ppdb"
              className="inline-flex items-center gap-2 rounded-md px-4 py-2 bg-linear-to-r from-indigo-600 to-purple-600 text-white shadow">
              Daftar Sekarang
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-border">
            <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-3">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className="text-sm font-medium text-foreground/90 hover:text-blue-600">
                  {item.label}
                </a>
              ))}

              <Link
                href="/ppdb"
                className="inline-flex items-center gap-2 rounded-md px-4 py-2 bg-linear-to-r from-indigo-600 to-purple-600 text-white shadow">
                Daftar Sekarang
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* HERO / BERANDA */}
      <main className="pt-20">
        <section
          id="beranda"
          className="relative min-h-[80vh] flex items-center">
          <div className="absolute inset-0 -z-10">
            <div className="absolute right-0 top-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
            <div className="absolute left-0 bottom-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
          </div>

          <div className="max-w-7xl mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-block mb-4 px-3 py-1 bg-secondary/20 rounded-full">
                <p className="text-2xl font-semibold text-blue-600">
                  📋 Pendaftaran Terbuka
                </p>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold mb-6">
                Penerimaan Peserta Didik Baru
              </h1>

              <p className="text-lg text-gray-500 max-w-lg mb-6">
                Bergabunglah dengan SDIT Baitul Ihsan — sekolah Islam terpadu
                dengan kurikulum Qur'ani, akademik unggul dan pembentukan
                karakter islami.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 mb-8">
                <Link
                  href="/ppdb"
                  className="inline-flex items-center gap-2 rounded-md px-4 py-2 bg-linear-to-r from-indigo-600 to-purple-600 text-white shadow">
                  Daftar Sekarang
                  <ArrowRight size={16} />
                </Link>
                <Button
                  className="border border-primary text-blue-600 bg-transparent"
                  onClick={() => {
                    // example: trigger brochures download or open modal
                    const link = document.createElement("a");
                    link.href = "/brosur.pdf";
                    link.target = "_blank";
                    document.body.appendChild(link);
                    link.click();
                    link.remove();
                  }}>
                  Download Brosur
                </Button>
              </div>

              <div className="flex gap-8 text-sm">
                <div>
                  <p className="font-bold text-blue-600 text-2xl">500+</p>
                  <p className="text-gray-500">Siswa Aktif</p>
                </div>
                <div>
                  <p className="font-bold text-blue-600 text-2xl">15+</p>
                  <p className="text-gray-500">Tahun Berdiri</p>
                </div>
                <div>
                  <p className="font-bold text-blue-600 text-2xl">100%</p>
                  <p className="text-gray-500">Lulusan Lanjut</p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden h-72 md:h-[420px] bg-muted">
              <img
                src="/islamic-school-students-learning-together-in-moder.jpg"
                alt="Siswa"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* PROFIL (Visi & Misi) */}
        <section id="profil" className="py-20 bg-white border-t border-border">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-semibold mb-2">
                Visi & Misi
              </h2>
              <div className="w-16 h-1 bg-gradient-accent mx-auto rounded-full" />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="p-6">
                <div className="w-12 h-12 rounded-lg bg-blue-600/10 flex items-center justify-center mb-4">
                  👁️
                </div>
                <h3 className="text-xl font-bold text-blue-600 mb-2">Visi</h3>
                <p className="text-gray-500">
                  Menjadi lembaga pendidikan Islam terpadu yang menghasilkan
                  generasi Qur'ani, cerdas, beriman, dan berakhlak mulia serta
                  siap menghadapi tantangan zaman.
                </p>
              </Card>

              <Card className="p-6">
                <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-4">
                  🎯
                </div>
                <h3 className="text-xl font-bold text-blue-600 mb-2">Misi</h3>
                <ul className="space-y-3 text-gray-500">
                  <li>• Menguatkan hafalan dan pemahaman Al-Qur'an</li>
                  <li>• Mengembangkan akademik dengan standar nasional</li>
                  <li>• Membangun karakter dan kepribadian islami</li>
                </ul>
              </Card>
            </div>
          </div>
        </section>

        {/* KEUNGGULAN */}
        <section id="program" className="py-20">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-semibold mb-2">
                Keunggulan Sekolah
              </h2>
              <p className="text-gray-500">
                Kami menawarkan program pendidikan terbaik untuk masa depan
                cemerlang
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  icon: "📖",
                  title: "Penguatan Tahfidz",
                  desc: "Program hafalan Qur'an dengan metode terpadu",
                },
                {
                  icon: "🧮",
                  title: "Akademik Unggul",
                  desc: "Kurikulum terpadu dengan standar internasional",
                },
                {
                  icon: "👨‍🏫",
                  title: "Guru Profesional",
                  desc: "Pendidik bersertifikat dan berpengalaman",
                },
                {
                  icon: "⭐",
                  title: "Pembiasaan Adab",
                  desc: "Pembentukan kepribadian islami sejak dini",
                },
                {
                  icon: "🏫",
                  title: "Fasilitas Lengkap",
                  desc: "Sarana dan prasarana modern dan nyaman",
                },
                {
                  icon: "🌱",
                  title: "Lingkungan Aman",
                  desc: "Kampus yang asri, aman, dan kondusif",
                },
              ].map((it, idx) => (
                <Card key={idx} className="text-center p-6">
                  <div className="text-4xl mb-3">{it.icon}</div>
                  <h3 className="font-bold mb-2">{it.title}</h3>
                  <p className="text-gray-500 text-sm">{it.desc}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* FASILITAS */}
        <section
          id="fasilitas"
          className="py-20 bg-white border-y border-border">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-semibold mb-2">
                Fasilitas Sekolah
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: "Ruang Kelas Modern",
                  image: "/modern-tech-classroom.png",
                },
                {
                  title: "Lapangan Olahraga",
                  image: "/sports-field-outdoor.jpg",
                },
                { title: "Perpustakaan", image: "/modern-library.png" },
                { title: "Laboratorium", image: "/science-laboratory.png" },
                { title: "Masjid Sekolah", image: "/mosque-prayer-hall.png" },
                { title: "Ruang Tahfidz", image: "/quran-study-room.jpg" },
              ].map((f, i) => (
                <div
                  key={i}
                  className="group rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition cursor-pointer">
                  <div className="relative h-48 bg-muted">
                    <img
                      src={f.image}
                      alt={f.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-blue-600/40 to-transparent flex items-end p-4">
                      <h3 className="text-white font-bold">{f.title}</h3>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PPDB TIMELINE */}
        <section id="ppdb" className="py-20">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-semibold mb-2">
                Jadwal PPDB
              </h2>
            </div>

            <div className="max-w-3xl mx-auto">
              {[
                {
                  date: "Januari - Februari",
                  title: "Pembukaan Pendaftaran",
                  desc: "Pendaftaran siswa baru dibuka",
                },
                {
                  date: "Februari - Maret",
                  title: "Observasi Anak",
                  desc: "Proses observasi karakter dan kemampuan calon siswa",
                },
                {
                  date: "Maret - April",
                  title: "Wawancara Orang Tua",
                  desc: "Sesi wawancara dengan orang tua",
                },
                {
                  date: "April",
                  title: "Pengumuman Hasil",
                  desc: "Pengumuman hasil seleksi",
                },
                {
                  date: "Mei - Juni",
                  title: "Daftar Ulang",
                  desc: "Daftar ulang dan persiapan tahun ajaran baru",
                },
              ].map((s, idx) => (
                <div key={idx} className="flex gap-6 mb-8 relative">
                  {idx !== 4 && (
                    <div className="absolute left-6 top-12 bottom-0 w-1 bg-linear-to-b from-blue-600 to-sky-400/50" />
                  )}

                  <div className="shrink-0">
                    <div className="w-12 h-12 rounded-full bg-gradient-accent flex items-center justify-center text-white font-bold relative z-10">
                      {idx + 1}
                    </div>
                  </div>

                  <Card className="flex-1 p-4">
                    <p className="text-sm font-bold text-secondary">{s.date}</p>
                    <h3 className="text-lg font-bold text-blue-600">
                      {s.title}
                    </h3>
                    <p className="text-gray-500 text-sm">{s.desc}</p>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="py-20 bg-white border-t border-border">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-semibold mb-2">
                Testimoni Orang Tua
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  name: "Ibu Siti Nurhaliza",
                  role: "Orang Tua Siswa",
                  text: "Alhamdulillah, putra saya berkembang sangat baik di SDIT Baitul Ihsan.",
                },
                {
                  name: "Pak Ahmad Rafiq",
                  role: "Orang Tua Siswa",
                  text: "Fasilitas lengkap dan guru-guru yang profesional.",
                },
                {
                  name: "Ibu Hana Wijaya",
                  role: "Orang Tua Siswa",
                  text: "Anak saya lebih tertarik belajar dan hafal Qur'an.",
                },
              ].map((t, i) => (
                <Card key={i} className="p-6">
                  <div className="flex gap-1 mb-4 text-secondary">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </div>
                  <p className="italic mb-4">"{t.text}"</p>
                  <p className="font-bold">{t.name}</p>
                  <p className="text-sm text-gray-500">{t.role}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-20">
          <div className="max-w-3xl mx-auto px-4 md:px-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-semibold">FAQ PPDB</h2>
            </div>

            <div className="space-y-4">
              {[
                {
                  q: "Apa saja syarat pendaftaran?",
                  a: "Calon siswa harus lulusan TK/RA atau setara, berusia sesuai ketentuan, dan bersedia mengikuti proses seleksi.",
                },
                {
                  q: "Berapa biaya pendaftaran dan SPP?",
                  a: "Biaya pendaftaran Rp. 500.000, paket SPP beragam.",
                },
                {
                  q: "Apa saja tahapan seleksi?",
                  a: "Observasi anak, wawancara orang tua, evaluasi akademik.",
                },
                {
                  q: "Apakah ada beasiswa?",
                  a: "Tersedia beasiswa prestasi dan sosial.",
                },
              ].map((f, i) => (
                <FAQCard key={i} question={f.q} answer={f.a} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-semibold mb-3">
              Siap Bergabung?
            </h2>
            <p className="text-gray-500 mb-6">
              Daftarkan anak Anda sekarang dan jadilah bagian dari keluarga
              besar SDIT Baitul Ihsan
            </p>
            <Link
              href="/ppdb"
              className="inline-flex items-center gap-2 rounded-md px-4 py-2 bg-linear-to-r from-indigo-600 to-purple-600 text-white shadow">
              Daftar Sekarang
              <ArrowRight size={16} />
            </Link>
          </div>
        </section>

        {/* FOOTER */}
        <footer
          id="kontak"
          className="bg-blue-600 text-blue-600-foreground py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="grid md:grid-cols-4 gap-6 mb-8">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center">
                    BI
                  </div>
                  <div>
                    <h3 className="font-bold">Baitul Ihsan</h3>
                    <p className="text-xs">SDIT</p>
                  </div>
                </div>
                <p className="text-sm">
                  Membangun Generasi Qur'ani, Cerdas, dan Berakhlak Mulia
                </p>
              </div>

              <div>
                <h4 className="font-bold mb-2">Navigasi</h4>
                <ul className="space-y-2 text-sm">
                  {["Beranda", "Profil", "Program", "Fasilitas"].map((l) => (
                    <li key={l}>
                      <a
                        href={`#${l.toLowerCase()}`}
                        onClick={(e) => handleNavClick(e, l.toLowerCase())}>
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-bold mb-2">PPDB</h4>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a href="#ppdb" onClick={(e) => handleNavClick(e, "ppdb")}>
                      Pendaftaran
                    </a>
                  </li>
                  <li>
                    <a href="#ppdb" onClick={(e) => handleNavClick(e, "ppdb")}>
                      Jadwal
                    </a>
                  </li>
                  <li>
                    <a href="#faq" onClick={(e) => handleNavClick(e, "faq")}>
                      FAQ
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold mb-2">Hubungi Kami</h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex gap-2 items-center">
                    <Phone size={14} /> <span>(021) 1234-5678</span>
                  </li>
                  <li className="flex gap-2 items-center">
                    <Mail size={14} /> <span>ppdb@baitulihsan.sch.id</span>
                  </li>
                  <li className="flex gap-2 items-center">
                    <MapPin size={14} /> <span>Jl. Imam Bonjol, Jakarta</span>
                  </li>
                  <li className="flex gap-2 items-center">
                    <Clock size={14} /> <span>08.00 - 16.00 WIB</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="border-t border-white/20 pt-4 text-sm flex flex-col md:flex-row justify-between gap-4">
              <p>&copy; 2025 SDIT Baitul Ihsan. Semua hak dilindungi.</p>
              <div className="flex gap-4">
                <a href="#">Facebook</a>
                <a href="#">Instagram</a>
                <a href="#">WhatsApp</a>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

/* Small FAQCard component placed after export to keep file organized */
function FAQCard({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <Card onClick={() => setIsOpen((s) => !s)} className="cursor-pointer">
      <div className="flex items-center justify-between">
        <div className="font-medium">{question}</div>
        <ChevronDown
          className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </div>
      {isOpen && <p className="mt-3 text-gray-500">{answer}</p>}
    </Card>
  );
}

/* small alias so the previous FAQItem usage still works in user's code */
function FAQItem(props: any) {
  return <FAQCard {...props} />;
}
