import { useState } from "react";
import { useAnggota } from "../../hooks/useAnggota.js";
import { shuffleArray } from "../../utils/helpers";

function Home() {
  const { dataAnggota } = useAnggota();
  const [jumlahKelompok, setJumlahKelompok] = useState(2);
  const [hasilKelompok, setHasilKelompok] = useState([]);

  const handleGenerate = () => {
    // Ambil hanya anggota yang statusnya "IKUT" (true)
    const anggotaAktif = dataAnggota.filter((item) => item.status);

    if (anggotaAktif.length === 0) {
      alert("Tidak ada anggota yang aktif untuk diacak!");
      return;
    }
    if (jumlahKelompok <= 0 || jumlahKelompok > anggotaAktif.length) {
      alert("Jumlah kelompok tidak valid!");
      return;
    }

    const diacak = shuffleArray(anggotaAktif);
    const kelompok = Array.from({ length: jumlahKelompok }, () => []);

    // Distribusikan anggota ke dalam kelompok (Round Robin)
    diacak.forEach((anggota, index) => {
      kelompok[index % jumlahKelompok].push(anggota);
    });

    setHasilKelompok(kelompok);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Control Panel */}
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 text-center max-w-xl mx-auto">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Acak Kelompok</h1>
        <p className="text-gray-500 mb-8">
          Total Peserta Aktif: <span className="font-bold">{dataAnggota.filter(a => a.status).length}</span> orang
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <div className="flex items-center bg-gray-50 p-2 rounded-xl border border-gray-200">
            <label className="text-sm font-medium text-gray-600 px-3">Jumlah Kelompok:</label>
            <input
              type="number"
              min="1"
              value={jumlahKelompok}
              onChange={(e) => setJumlahKelompok(Number(e.target.value))}
              className="w-20 px-3 py-2 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-center font-bold"
            />
          </div>
          <button
            onClick={handleGenerate}
            className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold rounded-xl shadow-md transform transition-all active:scale-95"
          >
            Mulai Acak 🎲
          </button>
        </div>
      </div>

      {/* Result Panel */}
      {hasilKelompok.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in-up">
          {hasilKelompok.map((kel, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                <h3 className="font-bold text-lg text-gray-800">Kelompok {index + 1}</h3>
                <span className="bg-blue-100 text-blue-800 text-xs font-bold px-2.5 py-1 rounded-full">
                  {kel.length} orang
                </span>
              </div>
              <ul className="p-6 space-y-3">
                {kel.map((anggota, idx) => (
                  <li key={anggota.id} className="flex items-center gap-3 text-gray-700">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-sm font-bold">
                      {idx + 1}
                    </span>
                    <span className="font-medium">{anggota.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;