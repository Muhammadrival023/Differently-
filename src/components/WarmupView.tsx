import React, { useState, useEffect, useCallback } from 'react';
import { ArrowLeft, ArrowUp, ArrowDown, ArrowRight, CheckCircle } from 'lucide-react';

interface WarmupViewProps {
  onBack: () => void;
  onStartFocus: () => void;
}

// Labirin 5x5 nyata (1 = dinding). Start (0,0), goal (4,4).
// Dulu: tab "Labirin Otak" hanya menampilkan pesan "berhasil diselesaikan"
// + tombol yang langsung menandai selesai tanpa permainan apa pun.
// Variasi: 3 tata letak dinding (semua sudah dicek bisa diselesaikan).
const MAZE_LAYOUTS: Array<Record<string, boolean>> = [
  {
    '0,2': true,
    '1,0': true, '1,2': true, '1,4': true,
    '3,1': true, '3,2': true, '3,3': true,
    '4,3': true,
  },
  {
    '0,2': true, '0,4': true,
    '1,4': true,
    '2,2': true, '2,3': true,
    '3,0': true,
    '4,0': true, '4,3': true,
  },
  {
    '0,3': true, '0,4': true,
    '1,3': true, '1,4': true,
    '2,0': true, '2,3': true,
    '4,2': true, '4,3': true,
  },
];
const MAZE_SIZE = 5;
const MAZE_START = { r: 0, c: 0 };
const MAZE_GOAL = { r: 4, c: 4 };

export const WarmupView: React.FC<WarmupViewProps> = ({ onBack, onStartFocus }) => {
  const [tab, setTab] = useState<'arrows' | 'maze'>('arrows');
  const [arrows, setArrows] = useState<string[]>(['↑', '→', '↓', '←', '↑', '→']);
  const [completed, setCompleted] = useState(false);
  const [mazeLayout, setMazeLayout] = useState(0);
  const [mazePos, setMazePos] = useState(MAZE_START);
  const [mazeSteps, setMazeSteps] = useState(0);

  const moveMaze = useCallback((dr: number, dc: number) => {
    const nr = mazePos.r + dr;
    const nc = mazePos.c + dc;
    if (nr < 0 || nr >= MAZE_SIZE || nc < 0 || nc >= MAZE_SIZE) return;
    if (MAZE_LAYOUTS[mazeLayout][`${nr},${nc}`]) return;
    setMazePos({ r: nr, c: nc });
    setMazeSteps((s) => s + 1);
    if (nr === MAZE_GOAL.r && nc === MAZE_GOAL.c) setCompleted(true);
  }, [mazePos, mazeLayout]);

  // Gerakkan dengan tombol panah keyboard saat tab labirin aktif.
  useEffect(() => {
    if (tab !== 'maze' || completed) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp') { e.preventDefault(); moveMaze(-1, 0); }
      if (e.key === 'ArrowDown') { e.preventDefault(); moveMaze(1, 0); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); moveMaze(0, -1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); moveMaze(0, 1); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [tab, completed, moveMaze]);

  const resetMaze = () => {
    setMazePos(MAZE_START);
    setMazeSteps(0);
    setCompleted(false);
  };

  const nextMaze = () => {
    setMazeLayout((l) => (l + 1) % MAZE_LAYOUTS.length);
    setMazePos(MAZE_START);
    setMazeSteps(0);
    setCompleted(false);
  };

  const handleArrowClick = (index: number) => {
    const newArr = [...arrows];
    newArr.splice(index, 1);
    setArrows(newArr);
    if (newArr.length === 0) {
      setCompleted(true);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 flex flex-col min-h-screen">
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-[#9E9289] hover:text-[#F5EFEA] bg-[#261F1B] hover:bg-[#342C27] px-4 py-2 rounded-xl transition-colors border border-[#3A302A]"
        >
          <ArrowLeft className="w-4 h-4" /> Kembali
        </button>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setTab('arrows')}
            className={`px-4 py-1.5 rounded-xl text-xs font-semibold ${tab === 'arrows' ? 'bg-[#E68A3E] text-white' : 'bg-[#261F1B] text-[#9E9289]'}`}
          >
            Teka-teki Panah
          </button>
          <button
            onClick={() => setTab('maze')}
            className={`px-4 py-1.5 rounded-xl text-xs font-semibold ${tab === 'maze' ? 'bg-[#E68A3E] text-white' : 'bg-[#261F1B] text-[#9E9289]'}`}
          >
            Labirin Otak
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center text-center bg-[#261F1B] border border-[#3A302A] rounded-3xl p-8 shadow-xl">
        <h2 className="text-xl font-bold text-[#F5EFEA] mb-2">Nyalakan Otak (Warm-up)</h2>
        <p className="text-xs text-[#9E9289] mb-8">
          Berhenti loading. Ketuk elemen di bawah untuk mencairkan kebekuan mental sebelum mulai fokus.
        </p>

        {completed ? (
          <div className="my-8">
            <CheckCircle className="w-16 h-16 text-emerald-400 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-[#F5EFEA] mb-2">Otak Sudah Menyala!</h3>
            <p className="text-xs text-[#9E9289] mb-6">Kamu siap memasuki sesi fokus terbaikmu.</p>
            <button
              onClick={onStartFocus}
              className="px-8 py-3.5 bg-gradient-to-r from-[#E68A3E] to-[#C26820] text-white text-sm font-semibold rounded-2xl shadow-lg"
            >
              Mulai Sesi Fokus Sekarang
            </button>
          </div>
        ) : tab === 'arrows' ? (
          <div className="my-6">
            <p className="text-xs text-[#9E9289] mb-6">Ketuk semua panah untuk membersihkan jalur berpikirmu:</p>
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              {arrows.map((arr, idx) => (
                <button
                  key={idx}
                  onClick={() => handleArrowClick(idx)}
                  className="w-16 h-16 bg-[#1A1512] hover:bg-[#342C27] border border-[#E68A3E]/40 rounded-2xl text-2xl text-[#E68A3E] font-bold shadow-md transition-transform hover:scale-105 flex items-center justify-center"
                >
                  {arr}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="my-6">
            <p className="text-xs text-[#9E9289] mb-2">Bawa titik oranye ke bendera 🏁 — pakai tombol panah atau keyboard:</p>
            <p className="text-[11px] text-[#E68A3E] mb-4">Labirin {mazeLayout + 1} dari {MAZE_LAYOUTS.length} • Langkah: {mazeSteps}</p>
            <div className="grid grid-cols-5 gap-1.5 w-64 h-64 mx-auto mb-6">
              {Array.from({ length: MAZE_SIZE }, (_, r) =>
                Array.from({ length: MAZE_SIZE }, (_, c) => {
                  const isWall = !!MAZE_LAYOUTS[mazeLayout][`${r},${c}`];
                  const isPlayer = mazePos.r === r && mazePos.c === c;
                  const isGoal = MAZE_GOAL.r === r && MAZE_GOAL.c === c;
                  return (
                    <div
                      key={`${r},${c}`}
                      className={`rounded-lg flex items-center justify-center text-lg ${
                        isWall
                          ? 'bg-[#3A302A]'
                          : isPlayer
                            ? 'bg-[#E68A3E] shadow-lg'
                            : isGoal
                              ? 'bg-emerald-600/30 border border-emerald-500/60'
                              : 'bg-[#1A1512] border border-[#3A302A]'
                      }`}
                    >
                      {isPlayer ? '●' : isGoal ? '🏁' : ''}
                    </div>
                  );
                })
              )}
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <button onClick={() => moveMaze(-1, 0)} className="w-12 h-12 bg-[#1A1512] hover:bg-[#342C27] border border-[#E68A3E]/40 rounded-xl text-[#E68A3E] flex items-center justify-center" aria-label="Atas">
                <ArrowUp className="w-5 h-5" />
              </button>
              <div className="flex gap-1.5">
                <button onClick={() => moveMaze(0, -1)} className="w-12 h-12 bg-[#1A1512] hover:bg-[#342C27] border border-[#E68A3E]/40 rounded-xl text-[#E68A3E] flex items-center justify-center" aria-label="Kiri">
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <button onClick={() => moveMaze(1, 0)} className="w-12 h-12 bg-[#1A1512] hover:bg-[#342C27] border border-[#E68A3E]/40 rounded-xl text-[#E68A3E] flex items-center justify-center" aria-label="Bawah">
                  <ArrowDown className="w-5 h-5" />
                </button>
                <button onClick={() => moveMaze(0, 1)} className="w-12 h-12 bg-[#1A1512] hover:bg-[#342C27] border border-[#E68A3E]/40 rounded-xl text-[#E68A3E] flex items-center justify-center" aria-label="Kanan">
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
              <button onClick={resetMaze} className="mt-3 text-xs text-[#9E9289] hover:text-[#F5EFEA] underline">
                Ulangi labirin
              </button>
              <button onClick={nextMaze} className="mt-1 text-xs text-[#E68A3E] hover:underline font-medium">
                Labirin baru (tata letak lain) →
              </button>
            </div>
          </div>
        )}

        <div className="mt-8 pt-4 border-t border-[#3A302A] w-full flex justify-center">
          <button
            onClick={onStartFocus}
            className="text-xs text-[#9E9289] hover:text-[#F5EFEA] underline"
          >
            Lewati dan langsung mulai fokus →
          </button>
        </div>
      </div>
    </div>
  );
};
