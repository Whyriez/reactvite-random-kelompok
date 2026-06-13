import { useState, useRef } from "react";
import { useAnggota } from "../hooks/useAnggota"; 
import { shuffleArray } from "../utils/helpers"; 
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import html2canvas from "html2canvas";

function Home() {
  const { dataAnggota } = useAnggota();
  const activeMembers = dataAnggota.filter((item) => item.status);
  
  // App Mode State
  const [activeTab, setActiveTab] = useState("teams"); // 'teams', 'picker', 'versus'

  // Result Data State
  const [groupCount, setGroupCount] = useState(2);
  const [groupResults, setGroupResults] = useState([]);
  
  // Picker State
  const [isRolling, setIsRolling] = useState(false);
  const [winner, setWinner] = useState(null);
  const [rotation, setRotation] = useState(0); // Wheel rotation in degrees

  const resultRef = useRef(null);

  const playWhoosh = () => {
    new Audio("https://actions.google.com/sounds/v1/foley/whoosh.ogg").play().catch(()=>{});
  };

  // --- FUNCTION: DIVIDE GROUPS & VERSUS ---
  const handleGenerateGroups = (mode) => {
    if (activeMembers.length < 2) return alert("Need at least 2 active members!");

    setIsRolling(true);
    setGroupResults([]);
    playWhoosh();

    setTimeout(() => {
      let pool = shuffleArray([...activeMembers]);
      let targetGroups = mode === 'versus' ? Math.ceil(pool.length / 2) : groupCount;
      let groups = Array.from({ length: targetGroups }, () => []);

      pool.forEach((member, index) => {
        groups[index % targetGroups].push(member);
      });

      setGroupResults(groups);
      setIsRolling(false);
      confetti({ particleCount: 150, spread: 80, origin: { y: 0.6 }, colors: ["#6366f1", "#8b5cf6"] });
    }, 1200);
  };

  // --- LOGIC: WHEEL OF FORTUNE (LUCKY PICKER) ---
  const totalSlices = activeMembers.length;
  const sliceAngle = 360 / (totalSlices || 1);
  
  // Color combinations for wheel slices
  const sliceColors = ["#6366f1", "#8b5cf6", "#ec4899", "#f43f5e", "#f59e0b", "#10b981", "#3b82f6"];
  
  // Create wheel background using conic-gradient
  const conicGradientString = activeMembers.map((_, i) => {
      return `${sliceColors[i % sliceColors.length]} ${i * sliceAngle}deg ${(i + 1) * sliceAngle}deg`;
  }).join(", ");

  const handlePickWinner = () => {
    if (totalSlices === 0) return;
    setIsRolling(true);
    setWinner(null);
    playWhoosh();

    // Rotation Calculation (Minimum 5 full rotations + Random Degrees)
    const randomDegree = Math.floor(Math.random() * 360);
    const extraRotations = 360 * 6; 
    const newRotation = rotation + extraRotations + randomDegree;

    setRotation(newRotation);

    // Calculate winner after CSS Transition finishes (4 seconds)
    setTimeout(() => {
      // Logic to find who is at 0 degrees (under the 12 o'clock needle)
      const currentMod = newRotation % 360;
      const pointingDegree = (360 - currentMod) % 360;
      const winIndex = Math.floor(pointingDegree / sliceAngle);

      setWinner(activeMembers[winIndex]);
      setIsRolling(false);
      confetti({ particleCount: 300, spread: 120, origin: { y: 0.5 } });
    }, 4000); 
  };

  const exportAsImage = async () => {
    if (resultRef.current) {
      const canvas = await html2canvas(resultRef.current, { scale: 2, backgroundColor: "#f8fafc" });
      const link = document.createElement("a");
      link.download = `Randomizer-Result-${new Date().getTime()}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-10 relative pb-20">
      
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="relative z-10">
        <div className="bg-white/80 backdrop-blur-xl p-8 md:p-10 rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-white text-center">
          
          <h1 className="text-4xl md:text-5xl font-black mb-8 tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500">
            Select Randomizer Mode
          </h1>

          <div className="flex flex-wrap justify-center gap-3 mb-10 bg-gray-50/50 p-2 rounded-3xl inline-flex border border-gray-100">
            {[
              { id: "teams", icon: "👥", label: "Divide Teams" },
              { id: "picker", icon: "🎡", label: "Lucky Wheel" },
              { id: "versus", icon: "⚔️", label: "Versus 1v1" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id); setGroupResults([]); setWinner(null); }}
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
                    <label className="text-sm font-bold text-gray-500 mr-3">Divide into:</label>
                    <input type="number" min="2" max={activeMembers.length} value={groupCount} onChange={(e) => setGroupCount(Number(e.target.value))} className="w-16 h-12 bg-transparent text-2xl text-indigo-600 outline-none text-center font-black" />
                  </div>
                  <button onClick={() => handleGenerateGroups('teams')} disabled={isRolling} className="px-10 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-lg rounded-2xl shadow-lg transition-all active:scale-95 disabled:opacity-50">
                    {isRolling ? "Generating..." : "Create Teams 🚀"}
                  </button>
                </div>
              )}

              {activeTab === "versus" && (
                <div>
                  <p className="text-gray-500 mb-6 font-medium">Create random 1v1 matchup brackets.</p>
                  <button onClick={() => handleGenerateGroups('versus')} disabled={isRolling} className="px-10 py-4 bg-rose-500 hover:bg-rose-600 text-white font-bold text-lg rounded-2xl shadow-lg transition-all active:scale-95 disabled:opacity-50">
                    {isRolling ? "Matching..." : "Generate Matches ⚔️"}
                  </button>
                </div>
              )}

              {/* WHEEL OF FORTUNE */}
              {activeTab === "picker" && (
                <div className="flex flex-col items-center">
                  <p className="text-gray-500 mb-8 font-medium">Who will be chosen? Spin the wheel!</p>
                  
                  {/* Wheel Container */}
                  <div className="relative w-72 h-72 sm:w-80 sm:h-80 mb-8">
                     {/* Needle Pointer */}
                     <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[16px] border-r-[16px] border-t-[26px] border-l-transparent border-r-transparent border-t-gray-800 drop-shadow-xl z-20"></div>

                     {/* The Wheel */}
                     <div
                       className="w-full h-full rounded-full border-[6px] border-white shadow-2xl overflow-hidden relative"
                       style={{
                         transition: 'transform 4s cubic-bezier(0.1, 0.7, 0.1, 1)', // Smooth slow-down curve
                         transform: `rotate(${rotation}deg)`,
                         background: activeMembers.length > 0 ? `conic-gradient(${conicGradientString})` : '#e5e7eb'
                       }}
                     >
                       {/* Text inside the Wheel */}
                       {activeMembers.map((item, i) => {
                          const angle = (i * sliceAngle) + (sliceAngle / 2); // Center text in slice
                          return (
                            <div
                              key={item.id}
                              className="absolute top-1/2 left-1/2 w-[50%] h-6 -translate-y-1/2 origin-left flex items-center justify-end pr-5"
                              style={{ transform: `rotate(${angle - 90}deg)` }} // offset -90 to sync with 12 o'clock conic gradient
                            >
                              <span className="text-white font-extrabold text-xs sm:text-sm truncate max-w-[85%] drop-shadow-md">
                                 {item.name}
                              </span>
                            </div>
                          )
                       })}
                     </div>
                  </div>

                  {/* Winner Announcement */}
                  <div className="h-16 mb-4 flex items-center justify-center">
                     {isRolling ? (
                        <h2 className="text-2xl font-bold text-gray-400 animate-pulse">Wheel is spinning...</h2>
                     ) : winner ? (
                        <motion.h2 initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-4xl sm:text-5xl font-black text-amber-500 uppercase drop-shadow-[0_0_15px_rgba(251,191,36,0.3)]">
                          🎉 {winner.name} 🎉
                        </motion.h2>
                     ) : null}
                  </div>

                  <button onClick={handlePickWinner} disabled={isRolling || activeMembers.length === 0} className="px-12 py-4 bg-gradient-to-r from-amber-400 to-amber-600 hover:from-amber-500 hover:to-amber-700 text-white font-black text-xl rounded-2xl shadow-lg transition-all active:scale-95 disabled:opacity-50 border-b-4 border-amber-700 active:border-b-0 active:translate-y-1">
                    {isRolling ? "Spinning..." : "Spin Wheel 🎡"}
                  </button>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

        </div>
      </motion.div>

      {/* RESULTS AREA (Only for Teams & Versus modes) */}
      <AnimatePresence>
        {groupResults.length > 0 && !isRolling && activeTab !== "picker" && (
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -40 }} className="space-y-6">
            <div className="flex justify-between items-end mb-4">
              <h2 className="text-2xl font-extrabold text-gray-800">📋 Results</h2>
              <button onClick={exportAsImage} className="text-sm bg-white border border-gray-200 px-4 py-2 rounded-xl font-bold hover:bg-gray-50 shadow-sm transition-all">
                📸 Download Image
              </button>
            </div>

            <div ref={resultRef} className="p-4 -m-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {groupResults.map((group, index) => (
                  <motion.div key={index} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: index * 0.1 }} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 relative">
                    <div className={`px-6 py-5 border-b border-gray-100 flex justify-between items-center ${activeTab === 'versus' ? 'bg-rose-50' : 'bg-indigo-50'}`}>
                      <h3 className={`font-black text-lg ${activeTab === 'versus' ? 'text-rose-700' : 'text-indigo-700'}`}>
                        {activeTab === 'versus' ? `Match ${index + 1}` : `Team ${index + 1}`}
                      </h3>
                      <span className="bg-white text-gray-600 text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                        {group.length} ppl
                      </span>
                    </div>

                    <ul className="p-4 space-y-3">
                      {group.map((member, idx) => (
                        <li key={member.id} className="flex items-center gap-4 bg-gray-50/50 p-3 rounded-2xl">
                          {activeTab === 'versus' && idx === 1 && (
                             <span className="absolute left-1/2 -translate-x-1/2 font-black text-rose-500 italic text-xl bg-white px-2 rounded-full shadow-sm">VS</span>
                          )}
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${activeTab === 'versus' ? 'bg-rose-100 text-rose-600' : 'bg-indigo-100 text-indigo-600'}`}>
                            {idx + 1}
                          </div>
                          <span className="font-bold text-gray-800 text-lg">{member.name}</span>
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