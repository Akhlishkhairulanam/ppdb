"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function PPDBPage() {
  const router = useRouter();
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

  const inputClass =
    "w-full border border-gray-300 rounded-lg px-3 py-2 text-sm placeholder-black text-black bg-white outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition";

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
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      fd.append("foto", files.foto);
      fd.append("kk", files.kk);
      fd.append("akta", files.akta);

      const res = await fetch("/api/ppdb", { method: "POST", body: fd });
      const data = await res.json();

      if (!res.ok) throw new Error(data?.message || "Gagal mendaftar");

      router.push(
        `/ppdb/success?no=${encodeURIComponent(data.data.no_pendaftaran)}`
      );
    } catch (err) {
      setError(err.message || "Terjadi kesalahan");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-6 text-center">
          <h1 className="text-3xl font-bold text-black">
            Formulir Pendaftaran PPDB
          </h1>
          <p className="text-gray-700">
            Lengkapi data calon siswa dan unggah dokumen yang diperlukan.
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded bg-red-100 text-red-700 border border-red-200 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="grid gap-6 text-black">
          {/* INPUT GRID */}
          <div className="grid md:grid-cols-2 gap-4">
            <input
              className={inputClass}
              name="nama"
              value={form.nama}
              onChange={handleChange}
              placeholder="Nama Lengkap"
            />
            <input
              className={inputClass}
              name="nik"
              value={form.nik}
              onChange={handleChange}
              placeholder="NIK (opsional)"
            />
            <input
              className={inputClass}
              name="tempat_lahir"
              value={form.tempat_lahir}
              onChange={handleChange}
              placeholder="Tempat Lahir"
            />
            <input
              className={inputClass}
              type="date"
              name="tanggal_lahir"
              value={form.tanggal_lahir}
              onChange={handleChange}
            />

            <select
              className={inputClass}
              name="jenis_kelamin"
              value={form.jenis_kelamin}
              onChange={handleChange}>
              <option value="">Jenis Kelamin</option>
              <option value="Laki-laki">Laki-laki</option>
              <option value="Perempuan">Perempuan</option>
            </select>

            <input
              className={inputClass}
              name="no_hp"
              value={form.no_hp}
              onChange={handleChange}
              placeholder="Nomor HP Orang Tua"
            />
            <input
              className={inputClass}
              name="nama_ayah"
              value={form.nama_ayah}
              onChange={handleChange}
              placeholder="Nama Ayah"
            />
            <input
              className={inputClass}
              name="nama_ibu"
              value={form.nama_ibu}
              onChange={handleChange}
              placeholder="Nama Ibu"
            />
          </div>

          {/* ALAMAT */}
          <textarea
            className={inputClass}
            name="alamat"
            value={form.alamat}
            onChange={handleChange}
            placeholder="Alamat Lengkap"
            rows={3}
          />

          {/* BERKAS */}
          <div className="grid md:grid-cols-3 gap-4">
            <label className="flex flex-col gap-1 text-sm font-medium">
              Foto Anak (jpg/png)
              <input
                type="file"
                name="foto"
                accept="image/*"
                onChange={handleFile}
                className="text-sm"
              />
            </label>

            <label className="flex flex-col gap-1 text-sm font-medium">
              Scan KK (pdf/jpg)
              <input
                type="file"
                name="kk"
                accept="application/pdf,image/*"
                onChange={handleFile}
                className="text-sm"
              />
            </label>

            <label className="flex flex-col gap-1 text-sm font-medium">
              Scan Akta Lahir (pdf/jpg)
              <input
                type="file"
                name="akta"
                accept="application/pdf,image/*"
                onChange={handleFile}
                className="text-sm"
              />
            </label>
          </div>

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-md py-3 text-white font-medium bg-linear-to-r from-indigo-600 to-purple-600 shadow hover:opacity-90 transition">
            {loading ? "Mengirim..." : "Kirim Pendaftaran"}
          </button>
        </form>
      </div>
    </main>
  );
}
