import { useState } from "react";
import { useAnggota } from "../hooks/useAnggota";
import { motion, AnimatePresence } from "framer-motion";

function Admin() {
  const { dataAnggota, addData, removeData, toggleStatus, clearData } = useAnggota();
  const [inputName, setInputName] = useState("");
  
  // State untuk mengontrol visibilitas Modal
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputName.trim()) return;
    addData(inputName);
    setInputName("");
  };

  const handleConfirmClear = () => {
    clearData();
    setIsModalOpen(false); // Tutup modal setelah data dihapus
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* SECTION INPUT */}
      <div className="bg-white p-6 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Kelola Anggota</h2>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={inputName}
            onChange={(e) => setInputName(e.target.value)}
            placeholder="Masukkan nama..."
            className="flex-1 px-5 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none font-medium transition-all"
            required
          />
          <button
            type="submit"
            className="px-8 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl transition-all shadow-md active:scale-95"
          >
            + Tambah
          </button>
        </form>
      </div>

      {/* SECTION DAFTAR (Space Efficient Layout) */}
      <div className="bg-white p-6 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">
            Daftar Aktif <span className="text-indigo-600">({dataAnggota.filter(a => a.status).length}/{dataAnggota.length})</span>
          </h2>
          {dataAnggota.length > 0 && (
            <button 
              onClick={() => setIsModalOpen(true)} // Buka modal saat diklik
              className="text-sm text-red-500 hover:text-red-700 font-bold px-4 py-2 bg-red-50 hover:bg-red-100 rounded-xl transition-colors"
            >
               Kosongkan Semua
            </button>
          )}
        </div>
        
        {/* Layout Kapsul (Chips) Menyamping */}
        <div className="flex flex-wrap gap-2.5 max-h-[50vh] overflow-y-auto pb-2 pr-2 custom-scrollbar">
          {dataAnggota.length === 0 && (
            <p className="text-gray-400 text-sm italic w-full text-center py-4">Belum ada data anggota.</p>
          )}
          {dataAnggota.map((item) => (
            <div 
              key={item.id} 
              className={`group flex items-center gap-2 px-3.5 py-2 rounded-full border shadow-sm transition-all duration-300 ${
                item.status 
                  ? "bg-white border-gray-200 hover:border-indigo-300 hover:shadow-md" 
                  : "bg-gray-100 border-transparent opacity-60 hover:opacity-100"
              }`}
            >
              {/* Indikator Titik (Bisa diklik untuk Toggle Status) */}
              <button 
                onClick={() => toggleStatus(item.id)} 
                className={`w-3 h-3 rounded-full transition-colors flex-shrink-0 ${
                  item.status ? "bg-emerald-500 hover:bg-emerald-600 shadow-[0_0_8px_rgba(16,185,129,0.4)]" : "bg-gray-400 hover:bg-gray-500"
                }`}
                title={item.status ? "Matikan Status" : "Aktifkan Status"}
              />
              
              <span className={`font-bold text-sm max-w-[120px] truncate ${!item.status ? "text-gray-400 line-through" : "text-gray-700"}`}>
                {item.name}
              </span>
              
              {/* Tombol Hapus X */}
              <button 
                onClick={() => removeData(item.id)} 
                className="text-gray-300 hover:text-rose-500 hover:bg-rose-50 rounded-full p-0.5 transition-all flex-shrink-0"
                title="Hapus Anggota"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* --- CUSTOM MODAL KONFIRMASI --- */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/40 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", bounce: 0.4, duration: 0.4 }}
              className="bg-white rounded-3xl p-6 md:p-8 max-w-sm w-full shadow-2xl border border-gray-100"
            >
              {/* Icon Peringatan */}
              <div className="flex justify-center mb-5">
                <div className="w-16 h-16 rounded-full bg-rose-100 flex items-center justify-center text-rose-500 shadow-inner">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </div>
              </div>
              
              <h3 className="text-2xl font-black text-center text-gray-800 mb-2">Hapus Semua?</h3>
              <p className="text-center text-gray-500 mb-8 font-medium">
                Tindakan ini tidak dapat dibatalkan. Semua data anggota akan dihapus secara permanen.
              </p>
              
              <div className="flex gap-3">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-3.5 rounded-2xl font-bold text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors active:scale-95"
                >
                  Batal
                </button>
                <button
                  onClick={handleConfirmClear}
                  className="flex-1 py-3.5 rounded-2xl font-bold text-white bg-rose-500 hover:bg-rose-600 shadow-md shadow-rose-500/30 transition-all active:scale-95"
                >
                  Ya, Hapus!
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Admin;