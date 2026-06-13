import { useState } from "react";
import { useAnggota } from "../../hooks/useAnggota.js";

function Admin() {
  const { dataAnggota, addData, removeData, toggleStatus, clearData } = useAnggota();
  const [inputName, setInputName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputName.trim()) return;
    addData(inputName);
    setInputName("");
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Tambah Anggota</h2>
        <form onSubmit={handleSubmit} className="flex gap-3">
          <input
            type="text"
            value={inputName}
            onChange={(e) => setInputName(e.target.value)}
            placeholder="Masukkan nama anggota..."
            className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
          />
          <button
            type="submit"
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition-all shadow-sm active:scale-95"
          >
            Tambah
          </button>
        </form>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">
            Daftar Anggota ({dataAnggota.length})
          </h2>
          {dataAnggota.length > 0 && (
            <button
              onClick={clearData}
              className="text-sm text-red-600 hover:text-red-700 font-medium px-3 py-1 rounded-lg hover:bg-red-50 transition-colors"
            >
              Hapus Semua
            </button>
          )}
        </div>

        {dataAnggota.length === 0 ? (
          <div className="text-center py-8 text-gray-400">Belum ada data anggota.</div>
        ) : (
          <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-2">
            {dataAnggota.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100 hover:border-blue-200 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => toggleStatus(item.id)}
                    className={`w-12 text-xs font-bold py-1.5 rounded-md transition-colors ${
                      item.status
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-200 text-gray-500 line-through"
                    }`}
                  >
                    {item.status ? "IKUT" : "SKIP"}
                  </button>
                  <span className={`font-medium ${!item.status && "text-gray-400"}`}>
                    {item.name}
                  </span>
                </div>
                <button
                  onClick={() => removeData(item.id)}
                  className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-lg transition-colors"
                  title="Hapus"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Admin;