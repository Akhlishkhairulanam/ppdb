    export default function PpdbPage() {
    return (
        <main className="min-h-screen bg-blue-50 py-16 px-4 flex justify-center">
        <div className="bg-white w-full max-w-4xl rounded-2xl shadow-xl p-10">

            {/* Judul */}
            <h1 className="text-3xl font-bold text-center text-gray-900">
            Formulir Pendaftaran konto PPDB
            </h1>
            <p className="text-center text-gray-600 mt-2">
            Tahun Ajaran 2025/2026
            </p>
        
            {/* Divider */}
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-3 mb-10 rounded-full"></div>

            {/* Section 1 */}
            <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-blue-600 text-white flex items-center justify-center rounded-full font-bold">
                1
            </div>
            <h2 className="text-xl font-semibold text-gray-800">
                Data Calon Siswa
            </h2>
            </div>

            <form className="space-y-6">

            {/* Nama */}
            <div>
                <label className="block font-semibold text-gray-800 mb-1">
                Nama Lengkap <span className="text-red-500">*</span>
                </label>
                <input
                type="text"
                placeholder="Masukkan nama lengkap"
                className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
            </div>

            {/* Tempat Lahir */}
            <div>
                <label className="block font-semibold text-gray-800 mb-1">
                Tempat Lahir <span className="text-red-500">*</span>
                </label>
                <input
                type="text"
                placeholder="Masukkan tempat lahir"
                className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
            </div>

            {/* Tanggal Lahir */}
            <div>
                <label className="block font-semibold text-gray-800 mb-1">
                Tanggal Lahir <span className="text-red-500">*</span>
                </label>
                <input
                type="date"
                className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
            </div>

            {/* Jenis Kelamin */}
            <div>
                <label className="block font-semibold text-gray-800 mb-1">
                Jenis Kelamin <span className="text-red-500">*</span>
                </label>
                <select className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-blue-500 focus:outline-none">
                <option value="">Pilih jenis kelamin</option>
                <option value="Laki-laki">Laki-laki</option>
                <option value="Perempuan">Perempuan</option>
                </select>
            </div>

            {/* Alamat */}
            <div>
                <label className="block font-semibold text-gray-800 mb-1">
                Alamat Lengkap <span className="text-red-500">*</span>
                </label>
                <textarea
                rows={3}
                placeholder="Masukkan alamat"
                className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-blue-500 focus:outline-none"
                ></textarea>
            </div>

            <div>
                <label className="block font-semibold text-gray-800 mb-1">
                Namaddd Lengkap <span className="text-red-500">* </span></label>
                <input
                type="text"
                className="w-full p-3 rounded-lg border"
                placeholder="Masukkan nama siswa"
                />
            </  div>

            {/* Button */}
            <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg font-semibold transition"
            >
                Kirim Pendaftaran
            </button>
            </form>
        </div>
        </main>
    );
    }
