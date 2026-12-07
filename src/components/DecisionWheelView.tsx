import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Sparkles, Dices, Play } from 'lucide-react';
import { Task } from '../types';

interface DecisionWheelViewProps {
  tasks: Task[];
  onBack: () => void;
  onStartTask: (taskId: string) => void;
}

export const DecisionWheelView: React.FC<DecisionWheelViewProps> = ({
  tasks,
  onBack,
  onStartTask,
}) => {
  const activeTasks = tasks.filter(t => !t.completed);
  const [spinning, setSpinning] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Dulu: interval tidak dibersihkan saat pengguna pindah tab di tengah
  // putaran — interval terus berjalan dan memanggil setState.
  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const spinWheel = () => {
    if (activeTasks.length === 0) return;
    setSpinning(true);
    setSelectedTask(null);

    let counter = 0;
    intervalRef.current = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * activeTasks.length);
      setSelectedTask(activeTasks[randomIndex]);
      counter++;
      if (counter > 15) {
        if (intervalRef.current) clearInterval(intervalRef.current);
        intervalRef.current = null;
        setSpinning(false);
      }
    }, 100);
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
        <h1 className="text-xl font-bold text-[#F5EFEA]">Pilihkan untukku (Decision Wheel)</h1>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <div className="w-80 h-80 sm:w-96 sm:h-96 rounded-full border-4 border-[#E68A3E] bg-[#261F1B] flex flex-col items-center justify-center p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-3 text-xs uppercase tracking-widest text-[#9E9289] font-medium">
            Berhenti memilih. Rodanya yang menentukan.
          </div>

          <div className="my-6">
            <Dices className={`w-16 h-16 text-[#E68A3E] mx-auto mb-4 ${spinning ? 'animate-bounce' : ''}`} />
            {activeTasks.length === 0 ? (
              <p className="text-sm text-[#9E9289]">Tidak ada tugas aktif saat ini. Tambahkan tugas terlebih dahulu!</p>
            ) : (
              <h3 className="text-xl sm:text-2xl font-bold text-[#F5EFEA] px-4">
                {selectedTask ? selectedTask.title : 'Putar rodanya!'}
              </h3>
            )}
          </div>

          {activeTasks.length > 0 && (
            <div className="flex items-center gap-3">
              <button
                onClick={spinWheel}
                disabled={spinning}
                className="px-8 py-3.5 bg-gradient-to-r from-[#E68A3E] to-[#C26820] hover:from-[#F2994A] text-white text-sm font-semibold rounded-2xl shadow-lg transition-all disabled:opacity-50 flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4" /> {spinning ? 'Memilih...' : 'Putar Roda'}
              </button>

              {selectedTask && !spinning && (
                <button
                  onClick={() => onStartTask(selectedTask.id)}
                  className="px-6 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold rounded-2xl shadow-lg transition-all flex items-center gap-2"
                >
                  <Play className="w-4 h-4 fill-current" /> Mulai Ini
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Daftar tugas aktif — roda memilih dari sini; tugas yang dipilih
          hanya pindah ke timer, tidak ditandai selesai. */}
      <div className="mt-8 bg-[#261F1B] border border-[#3A302A] rounded-3xl p-6 shadow-xl">
        <h3 className="text-sm font-bold text-[#F5EFEA] mb-3">
          Tugas aktif yang bisa dipilih roda ({activeTasks.length})
        </h3>
        {activeTasks.length === 0 ? (
          <p className="text-xs text-[#9E9289]">Belum ada tugas aktif. Tambahkan tugas dulu di Layar Utama atau Matriks Prioritas.</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {activeTasks.map((t) => (
              <span
                key={t.id}
                className={`text-xs px-3 py-1.5 rounded-full border ${
                  selectedTask?.id === t.id
                    ? 'bg-[#E68A3E] text-white border-[#E68A3E]'
                    : 'bg-[#1A1512] text-[#9E9289] border-[#3A302A]'
                }`}
              >
                {t.title}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
