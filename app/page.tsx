"use client";

import { useRouter } from "next/navigation";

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
  Star,
  Award,
  Users,
  BookOpen,
  Sparkles,
} from "lucide-react";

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
        "inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold shadow-lg transition-all duration-300 disabled:opacity-60 hover:shadow-xl hover:scale-105 active:scale-95 " +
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
        "rounded-2xl border border-gray-100 bg-white/80 backdrop-blur-sm shadow-lg hover:shadow-2xl transition-all duration-500 p-6 hover:-translate-y-2 " +
        className
      }>
      {children}
    </div>
  );
}

export default function HomePage() {
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeId, setActiveId] = useState("beranda");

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
    const headerOffset = 84;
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
    <div className="min-h-screen scroll-smooth bg-linear-to-br from-blue-50 via-purple-50 to-pink-50 text-gray-900">
      {/* NAVIGATION */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/90 backdrop-blur-xl shadow-xl"
            : "bg-transparent"
        }`}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-linear-to-br from-indigo-600 via-purple-600 to-pink-600 flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110">
              <Sparkles className="text-white" size={20} />
            </div>
            <div className="hidden sm:block">
              <h1 className="font-bold text-lg bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                SD IT Baitul Ihsan
              </h1>
              <p className="text-xs text-gray-500">Generasi Qur'ani & Cerdas</p>
            </div>
          </div>

          {/* Desktop menu */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${
                  activeId === item.id
                    ? "bg-linear-to-r from-indigo-600 to-purple-600 text-white shadow-lg"
                    : "text-gray-700 hover:bg-gray-100"
                }`}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Button
              onClick={() => router.push("/ppdb")}
              className="bg-linear-to-r from-indigo-600 via-purple-600 to-pink-600 text-white border-0">
              Daftar Sekarang
              <ArrowRight size={16} />
            </Button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-xl border-t border-gray-200 shadow-xl">
            <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-2">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`px-4 py-3 rounded-lg text-sm font-semibold transition ${
                    activeId === item.id
                      ? "bg-linear-to-r from-indigo-600 to-purple-600 text-white"
                      : "hover:bg-gray-100"
                  }`}>
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* HERO / BERANDA */}
      <main className="pt-20">
        <section
          id="beranda"
          className="relative min-h-screen flex items-center overflow-hidden">
          {/* Animated background elements */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute right-0 top-0 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute left-0 bottom-0 w-96 h-96 bg-indigo-400/20 rounded-full blur-3xl animate-pulse delay-1000" />
            <div className="absolute left-1/2 top-1/2 w-96 h-96 bg-pink-400/20 rounded-full blur-3xl animate-pulse delay-2000" />
          </div>

          <div className="max-w-7xl mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-linear-to-r from-indigo-100 to-purple-100 rounded-full border border-indigo-200 shadow-sm">
                <Star
                  className="text-indigo-600"
                  size={16}
                  fill="currentColor"
                />
                <p className="text-sm font-semibold bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  📋 Pendaftaran Dibuka 2025
                </p>
              </div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                <span className="bg-linear-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Penerimaan
                </span>
                <br />
                <span className="text-gray-900">Peserta Didik Baru</span>
              </h1>

              <p className="text-lg text-gray-600 max-w-lg leading-relaxed">
                Bergabunglah dengan SDIT Baitul Ihsan — sekolah Islam terpadu
                dengan kurikulum Qur'ani, akademik unggul dan pembentukan
                karakter islami yang cemerlang.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={() => router.push("/ppdb")}
                  className="bg-linear-to-r from-indigo-600 via-purple-600 to-pink-600 text-white border-0">
                  Daftar Sekarang
                  <ArrowRight size={16} />
                </Button>
                <Button className="border-2 border-indigo-600 text-indigo-600 bg-white hover:bg-indigo-50">
                  <BookOpen size={20} />
                  Download Brosur
                </Button>
              </div>

              <div className="grid grid-cols-3 gap-6 pt-6">
                {[
                  { num: "500+", label: "Siswa Aktif", icon: Users },
                  { num: "15+", label: "Tahun Berdiri", icon: Award },
                  { num: "100%", label: "Lulusan Lanjut", icon: Star },
                ].map((stat, i) => (
                  <div key={i} className="text-center space-y-2">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-linear-to-br from-indigo-100 to-purple-100 mb-2">
                      <stat.icon className="text-indigo-600" size={20} />
                    </div>
                    <p className="font-bold text-3xl bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                      {stat.num}
                    </p>
                    <p className="text-sm text-gray-600">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative group">
              <div className="absolute inset-0 bg-linear-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-3xl blur-2xl opacity-30 group-hover:opacity-40 transition duration-500" />
              <div className="relative rounded-3xl overflow-hidden h-[500px] shadow-2xl transform group-hover:scale-105 transition duration-500">
                <img
                  src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800"
                  alt="Students"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent" />
              </div>
            </div>
          </div>
        </section>

        {/* PROFIL (Visi & Misi) */}
        <section id="profil" className="py-24 relative">
          <div className="absolute inset-0 bg-white/60 backdrop-blur-sm" />
          <div className="max-w-7xl mx-auto px-4 md:px-6 relative">
            <div className="text-center mb-16 space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold">
                <span className="bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Visi & Misi
                </span>
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Komitmen kami dalam membentuk generasi unggul
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <Card className="group">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-linear-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-3xl shadow-lg group-hover:scale-110 transition duration-300">
                    👁️
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-3">
                      Visi
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      Menjadi lembaga pendidikan Islam terpadu yang menghasilkan
                      generasi Qur'ani, cerdas, beriman, dan berakhlak mulia
                      serta siap menghadapi tantangan zaman.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="group">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-linear-to-br from-purple-500 to-pink-600 flex items-center justify-center text-3xl shadow-lg group-hover:scale-110 transition duration-300">
                    🎯
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-3">
                      Misi
                    </h3>
                    <ul className="space-y-3 text-gray-600">
                      <li className="flex items-start gap-2">
                        <span className="text-purple-600 font-bold">✓</span>
                        <span>Menguatkan hafalan dan pemahaman Al-Qur'an</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-purple-600 font-bold">✓</span>
                        <span>
                          Mengembangkan akademik dengan standar nasional
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-purple-600 font-bold">✓</span>
                        <span>Membangun karakter dan kepribadian islami</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* KEUNGGULAN */}
        <section id="program" className="py-24">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="text-center mb-16 space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold">
                <span className="bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Keunggulan Sekolah
                </span>
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Program pendidikan terbaik untuk masa depan cemerlang
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  icon: "📖",
                  gradient: "from-blue-500 to-cyan-500",
                  title: "Penguatan Tahfidz",
                  desc: "Program hafalan Qur'an dengan metode terpadu",
                },
                {
                  icon: "🧮",
                  gradient: "from-purple-500 to-pink-500",
                  title: "Akademik Unggul",
                  desc: "Kurikulum terpadu dengan standar internasional",
                },
                {
                  icon: "👨‍🏫",
                  gradient: "from-indigo-500 to-purple-500",
                  title: "Guru Profesional",
                  desc: "Pendidik bersertifikat dan berpengalaman",
                },
                {
                  icon: "⭐",
                  gradient: "from-orange-500 to-red-500",
                  title: "Pembiasaan Adab",
                  desc: "Pembentukan kepribadian islami sejak dini",
                },
                {
                  icon: "🏫",
                  gradient: "from-green-500 to-emerald-500",
                  title: "Fasilitas Lengkap",
                  desc: "Sarana dan prasarana modern dan nyaman",
                },
                {
                  icon: "🌱",
                  gradient: "from-teal-500 to-cyan-500",
                  title: "Lingkungan Aman",
                  desc: "Kampus yang asri, aman, dan kondusif",
                },
              ].map((it, idx) => (
                <Card key={idx} className="text-center group">
                  <div
                    className={`w-20 h-20 mx-auto mb-4 rounded-2xl bg-linear-to-br ${it.gradient} flex items-center justify-center text-4xl shadow-lg group-hover:scale-110 transition duration-300`}>
                    {it.icon}
                  </div>
                  <h3 className="font-bold text-xl mb-2 text-gray-900">
                    {it.title}
                  </h3>
                  <p className="text-gray-600">{it.desc}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* FASILITAS */}
        <section
          id="fasilitas"
          className="py-24 relative bg-white/60 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="text-center mb-16 space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold">
                <span className="bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Fasilitas Sekolah
                </span>
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: "Ruang Kelas Modern", img: "🏫" },
                { title: "Lapangan Olahraga", img: "⚽" },
                { title: "Perpustakaan", img: "📚" },
                { title: "Laboratorium", img: "🔬" },
                { title: "Masjid Sekolah", img: "🕌" },
                { title: "Ruang Tahfidz", img: "📖" },
              ].map((f, i) => (
                <div
                  key={i}
                  className="group relative rounded-2xl overflow-hidden h-64 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                  <div className="absolute inset-0 bg-linear-to-br from-indigo-600 via-purple-600 to-pink-600 opacity-80 group-hover:opacity-90 transition" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6">
                    <div className="text-6xl mb-4 transform group-hover:scale-125 transition duration-500">
                      {f.img}
                    </div>
                    <h3 className="text-2xl font-bold text-center">
                      {f.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PPDB TIMELINE */}
        <section id="ppdb" className="py-24">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="text-center mb-16 space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold">
                <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Jadwal PPDB
                </span>
              </h2>
            </div>

            <div className="max-w-3xl mx-auto">
              {[
                {
                  date: "Januari - Februari",
                  title: "Pembukaan Pendaftaran",
                  desc: "Pendaftaran siswa baru dibuka",
                  color: "from-blue-500 to-cyan-500",
                },
                {
                  date: "Februari - Maret",
                  title: "Observasi Anak",
                  desc: "Proses observasi karakter dan kemampuan calon siswa",
                  color: "from-purple-500 to-pink-500",
                },
                {
                  date: "Maret - April",
                  title: "Wawancara Orang Tua",
                  desc: "Sesi wawancara dengan orang tua",
                  color: "from-indigo-500 to-purple-500",
                },
                {
                  date: "April",
                  title: "Pengumuman Hasil",
                  desc: "Pengumuman hasil seleksi",
                  color: "from-orange-500 to-red-500",
                },
                {
                  date: "Mei - Juni",
                  title: "Daftar Ulang",
                  desc: "Daftar ulang dan persiapan tahun ajaran baru",
                  color: "from-green-500 to-emerald-500",
                },
              ].map((s, idx) => (
                <div key={idx} className="flex gap-6 mb-8 relative group">
                  {idx !== 4 && (
                    <div className="absolute left-8 top-16 bottom-0 w-0.5 bg-gradient-to-b from-indigo-300 to-purple-300" />
                  )}

                  <div className="shrink-0 relative z-10">
                    <div
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center text-white font-bold text-xl shadow-lg group-hover:scale-110 transition duration-300`}>
                      {idx + 1}
                    </div>
                  </div>

                  <Card className="flex-1">
                    <p className="text-sm font-bold text-indigo-600 mb-1">
                      {s.date}
                    </p>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {s.title}
                    </h3>
                    <p className="text-gray-600">{s.desc}</p>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="py-24 bg-white/60 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="text-center mb-16 space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold">
                <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Testimoni Orang Tua
                </span>
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  name: "Ibu Siti Nurhaliza",
                  role: "Orang Tua Siswa",
                  text: "Alhamdulillah, putra saya berkembang sangat baik di SDIT Baitul Ihsan.",
                  avatar: "👩",
                },
                {
                  name: "Pak Ahmad Rafiq",
                  role: "Orang Tua Siswa",
                  text: "Fasilitas lengkap dan guru-guru yang profesional.",
                  avatar: "👨",
                },
                {
                  name: "Ibu Hana Wijaya",
                  role: "Orang Tua Siswa",
                  text: "Anak saya lebih tertarik belajar dan hafal Qur'an.",
                  avatar: "👩",
                },
              ].map((t, i) => (
                <Card key={i} className="relative">
                  <div className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl shadow-lg">
                    "
                  </div>
                  <div className="flex gap-1 mb-4 text-yellow-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={18} fill="currentColor" />
                    ))}
                  </div>
                  <p className="italic text-gray-600 mb-6">"{t.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-2xl">
                      {t.avatar}
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">{t.name}</p>
                      <p className="text-sm text-gray-500">{t.role}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-24">
          <div className="max-w-3xl mx-auto px-4 md:px-6">
            <div className="text-center mb-12 space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold">
                <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  FAQ PPDB
                </span>
              </h2>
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
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600" />
          <div className="absolute inset-0 bg-black/20" />

          <div className="max-w-4xl mx-auto px-4 md:px-6 text-center relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Siap Bergabung?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Daftarkan anak Anda sekarang dan jadilah bagian dari keluarga
              besar SDIT Baitul Ihsan
            </p>
            <Button
              onClick={() => router.push("/ppdb")}
              className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white border-0">
              Daftar Sekarang
              <ArrowRight size={16} />
            </Button>
          </div>
        </section>

        {/* FOOTER */}
        <footer id="kontak" className="bg-gray-900 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="grid md:grid-cols-4 gap-8 mb-12">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg">
                    <Sparkles size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Baitul Ihsan</h3>
                    <p className="text-xs text-gray-400">SDIT</p>
                  </div>
                </div>
                <p className="text-sm text-gray-400">
                  Membangun Generasi Qur'ani, Cerdas, dan Berakhlak Mulia
                </p>
              </div>

              <div>
                <h4 className="font-bold mb-4">Navigasi</h4>
                <ul className="space-y-2 text-sm text-gray-400">
                  {["Beranda", "Profil", "Program", "Fasilitas"].map((l) => (
                    <li key={l}>
                      <a
                        href={`#${l.toLowerCase()}`}
                        onClick={(e) => handleNavClick(e, l.toLowerCase())}
                        className="hover:text-white transition">
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-bold mb-4">PPDB</h4>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li>
                    <a
                      href="#ppdb"
                      onClick={(e) => handleNavClick(e, "ppdb")}
                      className="hover:text-white transition">
                      Pendaftaran
                    </a>
                  </li>
                  <li>
                    <a
                      href="#ppdb"
                      onClick={(e) => handleNavClick(e, "ppdb")}
                      className="hover:text-white transition">
                      Jadwal
                    </a>
                  </li>
                  <li>
                    <a
                      href="#faq"
                      onClick={(e) => handleNavClick(e, "faq")}
                      className="hover:text-white transition">
                      FAQ
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold mb-4">Hubungi Kami</h4>
                <ul className="space-y-3 text-sm text-gray-400">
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

            <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between gap-4 text-sm text-gray-400">
              <p>&copy; 2025 SDIT Baitul Ihsan. Semua hak dilindungi.</p>
              <div className="flex gap-6">
                <a href="#" className="hover:text-white transition">
                  Facebook
                </a>
                <a href="#" className="hover:text-white transition">
                  Instagram
                </a>
                <a href="#" className="hover:text-white transition">
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

function FAQCard({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <Card onClick={() => setIsOpen((s) => !s)} className="cursor-pointer">
      <div className="flex items-center justify-between">
        <div className="font-semibold text-gray-900">{question}</div>
        <ChevronDown
          className={`transition-transform text-indigo-600 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </div>
      {isOpen && <p className="mt-4 text-gray-600 leading-relaxed">{answer}</p>}
    </Card>
  );
}
