"use client";

import { useState } from "react";
import {
  User,
  Calendar,
  MapPin,
  Phone,
  Upload,
  CheckCircle,
  FileText,
  Users,
  Home,
  ArrowLeft,
  Sparkles,
} from "lucide-react";

export default function PPDBPage() {
  const [form, setForm] = useState({
    nama: "",
    nik: "",
    tempat_lahir: "",
    tanggal_lahir: "",
    jenis_kelamin: "",
    alamat: "",
    nama_ayah: "",
    nama_ibu: "",
    no_hp: "",
  });

  const [files, setFiles] = useState({ foto: null, kk: null, akta: null });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const inputClass =
    "w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 bg-white outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-300 hover:border-indigo-300";

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  }

  function handleFile(e) {
    const { name, files } = e.target;
    setFiles((s) => ({ ...s, [name]: files?.[0] || null }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!form.nama || !form.no_hp || !files.foto || !files.kk || !files.akta) {
      setError("Mohon lengkapi semua data dan upload dokumen yang diwajibkan.");
      return;
    }

    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 2000);
  }

  if (success) {
    return (
      <main className="min-h-screen bg-linear-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center p-8">
        <div className="max-w-2xl w-full">
          <div className="bg-white rounded-3xl shadow-2xl p-12 text-center space-y-6">
            <div className="w-24 h-24 mx-auto bg-linear-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center shadow-lg">
              <CheckCircle className="text-white" size={48} />
            </div>

            <h1 className="text-4xl font-bold bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Pendaftaran Berhasil!
            </h1>

            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-6 space-y-2">
              <p className="text-sm text-gray-600">Nomor Pendaftaran Anda</p>
              <p className="text-3xl font-bold text-indigo-600">
                PPDB-2025-00123
              </p>
            </div>

            <p className="text-gray-600 leading-relaxed">
              Terima kasih telah mendaftar di SDIT Baitul Ihsan. Kami akan
              menghubungi Anda segera untuk tahapan selanjutnya.
            </p>

            <button
              onClick={() => (window.location.href = "/")}
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
              <ArrowLeft size={20} />
              Kembali ke Beranda
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-linear-to-br from-blue-50 via-purple-50 to-pink-50 p-4 md:p-8">
      {/* Decorative background elements */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute left-0 bottom-0 w-96 h-96 bg-indigo-400/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center space-y-4">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-16 h-16 rounded-2xl bg-linear-to-br from-indigo-600 via-purple-600 to-pink-600 flex items-center justify-center shadow-lg">
              <Sparkles className="text-white" size={28} />
            </div>
            <div className="text-left">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                SDIT Baitul Ihsan
              </h1>
              <p className="text-sm text-gray-600">Generasi Qur'ani & Cerdas</p>
            </div>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Formulir Pendaftaran
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Lengkapi data calon siswa dan unggah dokumen yang diperlukan untuk
            memulai proses pendaftaran
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex justify-between items-center max-w-3xl mx-auto">
            {[
              { num: 1, label: "Data Siswa", active: true },
              { num: 2, label: "Dokumen", active: false },
              { num: 3, label: "Verifikasi", active: false },
            ].map((step, i) => (
              <div key={i} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg shadow-lg transition-all duration-300 ${
                      step.active
                        ? "bg-linear-to-br from-indigo-600 to-purple-600 text-white scale-110"
                        : "bg-white text-gray-400 border-2 border-gray-200"
                    }`}>
                    {step.num}
                  </div>
                  <p
                    className={`mt-2 text-sm font-medium ${
                      step.active ? "text-indigo-600" : "text-gray-400"
                    }`}>
                    {step.label}
                  </p>
                </div>
                {i < 2 && (
                  <div
                    className={`h-1 flex-1 mx-2 rounded ${
                      step.active
                        ? "bg-gradient-to-r from-indigo-600 to-purple-600"
                        : "bg-gray-200"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-6 p-4 rounded-2xl bg-red-50 border-2 border-red-200 flex items-start gap-3 animate-shake">
            <AlertCircle className="text-red-600 shrink-0 mt-0.5" size={20} />
            <p className="text-red-700 text-sm font-medium">{error}</p>
          </div>
        )}

        <div className="space-y-8">
          {/* Data Pribadi Section */}
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 space-y-6 border border-gray-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <User className="text-white" size={20} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">
                Data Pribadi Siswa
              </h3>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                  <User size={16} className="text-indigo-600" />
                  Nama Lengkap <span className="text-red-500">*</span>
                </label>
                <input
                  className={inputClass}
                  name="nama"
                  value={form.nama}
                  onChange={handleChange}
                  placeholder="Masukkan nama lengkap"
                />
              </div>

              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                  <FileText size={16} className="text-indigo-600" />
                  NIK (Opsional)
                </label>
                <input
                  className={inputClass}
                  name="nik"
                  value={form.nik}
                  onChange={handleChange}
                  placeholder="Nomor Induk Kependudukan"
                />
              </div>

              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                  <MapPin size={16} className="text-indigo-600" />
                  Tempat Lahir <span className="text-red-500">*</span>
                </label>
                <input
                  className={inputClass}
                  name="tempat_lahir"
                  value={form.tempat_lahir}
                  onChange={handleChange}
                  placeholder="Kota tempat lahir"
                />
              </div>

              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                  <Calendar size={16} className="text-indigo-600" />
                  Tanggal Lahir <span className="text-red-500">*</span>
                </label>
                <input
                  className={inputClass}
                  type="date"
                  name="tanggal_lahir"
                  value={form.tanggal_lahir}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                  <User size={16} className="text-indigo-600" />
                  Jenis Kelamin <span className="text-red-500">*</span>
                </label>
                <select
                  className={inputClass}
                  name="jenis_kelamin"
                  value={form.jenis_kelamin}
                  onChange={handleChange}>
                  <option value="">Pilih jenis kelamin</option>
                  <option value="Laki-laki">Laki-laki</option>
                  <option value="Perempuan">Perempuan</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                  <Phone size={16} className="text-indigo-600" />
                  Nomor HP Orang Tua <span className="text-red-500">*</span>
                </label>
                <input
                  className={inputClass}
                  name="no_hp"
                  value={form.no_hp}
                  onChange={handleChange}
                  placeholder="08xx xxxx xxxx"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                <Home size={16} className="text-indigo-600" />
                Alamat Lengkap <span className="text-red-500">*</span>
              </label>
              <textarea
                className={inputClass}
                name="alamat"
                value={form.alamat}
                onChange={handleChange}
                placeholder="Jalan, RT/RW, Kelurahan, Kecamatan, Kota"
                rows={3}
              />
            </div>
          </div>

          {/* Data Orang Tua Section */}
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 space-y-6 border border-gray-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-purple-500 to-pink-600 flex items-center justify-center">
                <Users className="text-white" size={20} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">
                Data Orang Tua
              </h3>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                  <User size={16} className="text-purple-600" />
                  Nama Ayah <span className="text-red-500">*</span>
                </label>
                <input
                  className={inputClass}
                  name="nama_ayah"
                  value={form.nama_ayah}
                  onChange={handleChange}
                  placeholder="Nama lengkap ayah"
                />
              </div>

              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                  <User size={16} className="text-purple-600" />
                  Nama Ibu <span className="text-red-500">*</span>
                </label>
                <input
                  className={inputClass}
                  name="nama_ibu"
                  value={form.nama_ibu}
                  onChange={handleChange}
                  placeholder="Nama lengkap ibu"
                />
              </div>
            </div>
          </div>

          {/* Upload Dokumen Section */}
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 space-y-6 border border-gray-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-pink-500 to-red-600 flex items-center justify-center">
                <Upload className="text-white" size={20} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">
                Upload Dokumen
              </h3>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  name: "foto",
                  label: "Foto Anak",
                  accept: "image/*",
                  icon: "📸",
                },
                {
                  name: "kk",
                  label: "Scan KK",
                  accept: "application/pdf,image/*",
                  icon: "📄",
                },
                {
                  name: "akta",
                  label: "Scan Akta",
                  accept: "application/pdf,image/*",
                  icon: "📋",
                },
              ].map((doc) => (
                <div key={doc.name} className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 block">
                    {doc.label} <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="file"
                      name={doc.name}
                      accept={doc.accept}
                      onChange={handleFile}
                      className="hidden"
                      id={doc.name}
                    />
                    <label
                      htmlFor={doc.name}
                      className="flex flex-col items-center justify-center h-40 border-2 border-dashed border-gray-300 rounded-2xl cursor-pointer hover:border-indigo-500 hover:bg-indigo-50/50 transition-all duration-300 group">
                      <div className="text-4xl mb-2 group-hover:scale-110 transition-transform">
                        {files[doc.name] ? "✅" : doc.icon}
                      </div>
                      <p className="text-sm text-gray-600 font-medium">
                        {files[doc.name] ? files[doc.name].name : "Pilih File"}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        {doc.accept.includes("image") ? "JPG/PNG" : "PDF/JPG"}
                      </p>
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => window.history.back()}
              className="flex-1 px-8 py-4 border-2 border-gray-300 text-gray-700 rounded-2xl font-semibold hover:bg-gray-50 transition-all duration-300 hover:scale-105 active:scale-95">
              Kembali
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-8 py-4 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white rounded-2xl font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed">
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Mengirim...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <CheckCircle size={20} />
                  Kirim Pendaftaran
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Info Footer */}
        <div className="mt-12 text-center text-sm text-gray-600 space-y-2">
          <p>
            Butuh bantuan? Hubungi kami di{" "}
            <span className="font-semibold text-indigo-600">
              ppdb@baitulihsan.sch.id
            </span>
          </p>
          <p>
            atau WhatsApp:{" "}
            <span className="font-semibold text-indigo-600">
              (021) 1234-5678
            </span>
          </p>
        </div>
      </div>
    </main>
  );
}
