// app/ppdb/success/page.jsx
"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";

export default function SuccessPage() {
  const sp = useSearchParams();
  const no = sp.get("no");

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto text-center bg-white p-8 rounded-lg shadow">
        <h1 className="text-2xl font-bold mb-3">Pendaftaran Berhasil</h1>
        <p className="mb-4 text-gray-700">
          Terima kasih! Pendaftaran Anda telah kami terima.
        </p>

        <div className="bg-indigo-50 border border-indigo-100 p-4 rounded mb-4">
          <p className="text-sm text-black">Nomor Pendaftaran Anda:</p>
          <p className="text-xl font-semibold text-indigo-700">{no || "-"}</p>
        </div>

        <Link
          href="/"
          className="inline-block mt-2 px-4 py-2 bg-linear-to-r from-indigo-600 to-purple-600 text-white rounded">
          Kembali ke Beranda
        </Link>
      </div>
    </main>
  );
}
