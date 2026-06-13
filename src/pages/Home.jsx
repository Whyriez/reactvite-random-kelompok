import { useState, useRef } from "react";
import { useAnggota } from "../hooks/useAnggota"; 
import { shuffleArray } from "../utils/helpers"; 
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import html2canvas from "html2canvas";

function Home() {
  const { dataAnggota } = useAnggota();
  const anggotaAktif = dataAnggota.filter((item) => item.status);
  
  const [activeTab, setActiveTab] = useState("teams");
  const [jumlahKelompok, setJumlahKelompok] = useState(2);
  const [hasilKelompok, setHasilKelompok] = useState([]);
  
  // State Wheel Picker
  const [isRolling, setIsRolling] = useState(false);
  const [winner, setWinner] = useState(null);
  const [rotation, setRotation] = useState(0); // Rotasi roda dalam derajat

  const resultRef = useRef(null);

  const playWhoosh = () => {
    new Audio("https://actions.google.com/sounds/v1/foley/whoosh.ogg").play().catch(()=>{});
  };

  // --- FUNGSI: BAGI KELOMPOK & VERSUS ---
  const handleGenerateGroups = (mode) => {
    if (anggotaAktif.length < 2) return alert("Minimal butuh 2 anggota aktif!");

    setIsRolling(true);
    setHasilKelompok([]);
    playWhoosh();

    setTimeout(() => {
      let pool = shuffleArray([...anggotaAktif]);
      let targetKelompok = mode === 'versus' ? Math.ceil(pool.length / 2) : jumlahKelompok;
      let kelompok = Array.from({ length: targetKelompok }, () => []);

      pool.forEach((anggota, index) => {
        kelompok[index % targetKelompok].push(anggota);
      });

      setHasilKelompok(kelompok);
      setIsRolling(false);
      confetti({ particleCount: 150, spread: 80, origin: { y: 0.6 }, colors: ["#6366f1", "#8b5cf6"] });
    }, 1200);
  };

  // --- LOGIKA WHEEL OF FORTUNE (LUCKY PICKER) ---
  const totalSlices = anggotaAktif.length;
  const sliceAngle = 360 / (totalSlices || 1);
  
  // Kombinasi warna untuk juring roda
  const sliceColors = ["#6366f1", "#8b5cf6", "#ec4899", "#f43f5e", "#f59e0b", "#10b981", "#3b82f6"];
  
  // Membuat background roda menggunakan conic-gradient
  const conicGradientString = anggotaAktif.map((_, i) => {
      return `${sliceColors[i % sliceColors.length]} ${i * sliceAngle}deg ${(i + 1) * sliceAngle}deg`;
  }).join(", ");

  const handlePickWinner = () => {
    if (totalSlices === 0) return;
    setIsRolling(true);
    setWinner(null);
    playWhoosh();

    // Kalkulasi Putaran (Minimal 5 Putaran penuh + Derajat Acak)
    const randomDegree = Math.floor(Math.random() * 360);
    const extraRotations = 360 * 6; 
    const newRotation = rotation + extraRotations + randomDegree;

    setRotation(newRotation);

    // Hitung pemenang setelah CSS Transition selesai (4 detik)
    setTimeout(() => {
      // Logika mencari siapa di posisi 0 derajat (di bawah jarum jam 12)
      const currentMod = newRotation % 360;
      const pointingDegree = (360 - currentMod) % 360;
      const winIndex = Math.floor(pointingDegree / sliceAngle);

      setWinner(anggotaAktif[winIndex]);
      setIsRolling(false);
      confetti({ particleCount: 300, spread: 120, origin: { y: 0.5 } });
    }, 4000); 
  };

  const exportAsImage = async () => {
    if (resultRef.current) {
      const canvas = await html2canvas(resultRef.current, { scale: 2, backgroundColor: "#f8fafc" });
      const link = document.createElement("a");
      link.download = `Hasil-Acak-${new Date().getTime()}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-10 relative pb-20">
      
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="relative z-10">
        <div className="bg-white/80 backdrop-blur-xl p-8 md:p-10 rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-white text-center">
          
          <h1 className="text-4xl md:text-5xl font-black mb-8 tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500">
            Pilih Mode Acak
          </h1>

          <div className="flex flex-wrap justify-center gap-3 mb-10 bg-gray-50/50 p-2 rounded-3xl inline-flex border border-gray-100">
            {[
              { id: "teams", icon: "👥", label: "Bagi Kelompok" },
              { id: "picker", icon: "🎡", label: "Roda Keberuntungan" },
              { id: "versus", icon: "⚔️", label: "Versus 1v1" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id); setHasilKelompok([]); setWinner(null); }}
                className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-sm transition-all duration-300 ${
                  activeTab === tab.id
                    ? "bg-white text-indigo-600 shadow-md border border-gray-100/50 scale-105"
                    : "text-gray-500 hover:text-gray-800 hover:bg-gray-100/80"
                }`}
              >
                <span className="text-lg">{tab.icon}</span> {tab.label}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === "teams" && (
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <div className="flex items-center bg-gray-50 px-5 py-2 rounded-2xl border border-gray-200">
                    <label className="text-sm font-bold text-gray-500 mr-3">Bagi jadi:</label>
                    <input type="number" min="2" max={anggotaAktif.length} value={jumlahKelompok} onChange={(e) => setJumlahKelompok(Number(e.target.value))} className="w-16 h-12 bg-transparent text-2xl text-indigo-600 outline-none text-center font-black" />
                  </div>
                  <button onClick={() => handleGenerateGroups('teams')} disabled={isRolling} className="px-10 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-lg rounded-2xl shadow-lg transition-all active:scale-95 disabled:opacity-50">
                    {isRolling ? "Meracik..." : "Bagi Tim Sekarang 🚀"}
                  </button>
                </div>
              )}

              {activeTab === "versus" && (
                <div>
                  <p className="text-gray-500 mb-6 font-medium">Buat bagan pertandingan berpasangan secara acak.</p>
                  <button onClick={() => handleGenerateGroups('versus')} disabled={isRolling} className="px-10 py-4 bg-rose-500 hover:bg-rose-600 text-white font-bold text-lg rounded-2xl shadow-lg transition-all active:scale-95 disabled:opacity-50">
                    {isRolling ? "Menyusun..." : "Buat Match ⚔️"}
                  </button>
                </div>
              )}

              {/* RODA KEBERUNTUNGAN (WHEEL OF FORTUNE) */}
              {activeTab === "picker" && (
                <div className="flex flex-col items-center">
                  <p className="text-gray-500 mb-8 font-medium">Siapakah yang akan terpilih? Putar rodanya!</p>
                  
                  {/* Container Roda */}
                  <div className="relative w-72 h-72 sm:w-80 sm:h-80 mb-8">
                     {/* Jarum Penunjuk di Atas Tengah */}
                     <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[16px] border-r-[16px] border-t-[26px] border-l-transparent border-r-transparent border-t-gray-800 drop-shadow-xl z-20"></div>

                     {/* Lingkaran Roda */}
                     <div
                       className="w-full h-full rounded-full border-[6px] border-white shadow-2xl overflow-hidden relative"
                       style={{
                         transition: 'transform 4s cubic-bezier(0.1, 0.7, 0.1, 1)', // Kurva animasi mulus agar melambat perlahan
                         transform: `rotate(${rotation}deg)`,
                         background: anggotaAktif.length > 0 ? `conic-gradient(${conicGradientString})` : '#e5e7eb'
                       }}
                     >
                       {/* Tulisan di dalam Roda */}
                       {anggotaAktif.map((item, i) => {
                          const angle = (i * sliceAngle) + (sliceAngle / 2); // Posisikan text di tengah juring
                          return (
                            <div
                              key={item.id}
                              className="absolute top-1/2 left-1/2 w-[50%] h-6 -translate-y-1/2 origin-left flex items-center justify-end pr-5"
                              style={{ transform: `rotate(${angle - 90}deg)` }} // offset -90 agar sinkron dengan arah jam 12 conic gradient
                            >
                              <span className="text-white font-extrabold text-xs sm:text-sm truncate max-w-[85%] drop-shadow-md">
                                 {item.name}
                              </span>
                            </div>
                          )
                       })}
                     </div>
                  </div>

                  {/* Pengumuman Pemenang */}
                  <div className="h-16 mb-4 flex items-center justify-center">
                     {isRolling ? (
                        <h2 className="text-2xl font-bold text-gray-400 animate-pulse">Roda sedang berputar...</h2>
                     ) : winner ? (
                        <motion.h2 initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-4xl sm:text-5xl font-black text-amber-500 uppercase drop-shadow-[0_0_15px_rgba(251,191,36,0.3)]">
                          🎉 {winner.name} 🎉
                        </motion.h2>
                     ) : null}
                  </div>

                  <button onClick={handlePickWinner} disabled={isRolling || anggotaAktif.length === 0} className="px-12 py-4 bg-gradient-to-r from-amber-400 to-amber-600 hover:from-amber-500 hover:to-amber-700 text-white font-black text-xl rounded-2xl shadow-lg transition-all active:scale-95 disabled:opacity-50 border-b-4 border-amber-700 active:border-b-0 active:translate-y-1">
                    {isRolling ? "Memutar..." : "Putar Roda 🎡"}
                  </button>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

        </div>
      </motion.div>

      {/* AREA HASIL (Hanya untuk mode Teams & Versus) */}
      <AnimatePresence>
        {hasilKelompok.length > 0 && !isRolling && activeTab !== "picker" && (
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -40 }} className="space-y-6">
            <div className="flex justify-between items-end mb-4">
              <h2 className="text-2xl font-extrabold text-gray-800">📋 Hasil Acakan</h2>
              <button onClick={exportAsImage} className="text-sm bg-white border border-gray-200 px-4 py-2 rounded-xl font-bold hover:bg-gray-50 shadow-sm transition-all">
                📸 Download Gambar
              </button>
            </div>

            <div ref={resultRef} className="p-4 -m-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {hasilKelompok.map((kel, index) => (
                  <motion.div key={index} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: index * 0.1 }} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 relative">
                    <div className={`px-6 py-5 border-b border-gray-100 flex justify-between items-center ${activeTab === 'versus' ? 'bg-rose-50' : 'bg-indigo-50'}`}>
                      <h3 className={`font-black text-lg ${activeTab === 'versus' ? 'text-rose-700' : 'text-indigo-700'}`}>
                        {activeTab === 'versus' ? `Match ${index + 1}` : `Kelompok ${index + 1}`}
                      </h3>
                      <span className="bg-white text-gray-600 text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                        {kel.length} org
                      </span>
                    </div>

                    <ul className="p-4 space-y-3">
                      {kel.map((anggota, idx) => (
                        <li key={anggota.id} className="flex items-center gap-4 bg-gray-50/50 p-3 rounded-2xl">
                          {activeTab === 'versus' && idx === 1 && (
                             <span className="absolute left-1/2 -translate-x-1/2 font-black text-rose-500 italic text-xl bg-white px-2 rounded-full shadow-sm">VS</span>
                          )}
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${activeTab === 'versus' ? 'bg-rose-100 text-rose-600' : 'bg-indigo-100 text-indigo-600'}`}>
                            {idx + 1}
                          </div>
                          <span className="font-bold text-gray-800 text-lg">{anggota.name}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Home;