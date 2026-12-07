import React, { useState } from 'react';
import { ArrowLeft, Focus, CheckCircle, Timer, RefreshCw } from 'lucide-react';
import { Task } from '../types';

interface FocusModeViewProps {
  tasks: Task[];
  onToggleTask: (id: string) => void;
  onStartTimer: () => void;
  onBack: () => void;
}

// Mode Fokus "Satu Tugas Saja": satu tugas di layar, sisanya disembunyikan
// sampai tugas ini selesai. Turunan dari Pomodoro + Eisenhower — tidak
// menambah konsep baru, hanya mode tampilan.
export const FocusModeView: React.FC<FocusModeViewProps> = ({
  tasks,
  onToggleTask,
  onStartTimer,
  onBack,
}) => {
  const active = tasks.filter((t) => !t.completed);
  const [index, setIndex] = useState(0);
  const current = active.length > 0 ? active[index % active.length] : null;

  const nextTask = () => {
    if (active.length > 1) setIndex((i) => (i + 1) % active.length);
  };

  const quadrantLabel = (p: Task['priority']) =>
    p === 'important-urgent' ? 'Penting & Mendesak'
    : p === 'important-not-urgent' ? 'Penting, Tidak Mendesak'
    : p === 'not-important-urgent' ? 'Tidak Penting, Mendesak'
    : 'Tidak Penting & Tidak Mendesak';

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 flex flex-col min-h-screen">
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-[#9E9289] hover:text-[#F5EFEA] bg-[#261F1B] hover:bg-[#342C27] px-4 py-2 rounded-xl transition-colors border border-[#3A302A]"
        >
          <ArrowLeft className="w-4 h-4" /> Kembali
        </button>
        <h1 className="text-xl font-bold text-[#F5EFEA] flex items-center gap-2">
          <Focus className="w-5 h-5 text-[#E68A3E]" /> Mode Fokus — Satu Tugas Saja
        </h1>
      </div>

      {current ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <p className="text-xs text-[#9E9289] mb-6">
            Tugas {active.length > 1 ? `${(index % active.length) + 1} dari ${active.length}` : 'satu-satunya'} • Yang lain disembunyikan dulu — tenang saja, mereka tidak ke mana-mana.
          </p>
          <div className="w-full bg-[#261F1B] border border-[#E68A3E]/40 rounded-3xl p-8 sm:p-12 shadow-2xl">
            <span className="text-xs px-3 py-1 rounded-full bg-[#E68A3E]/20 text-[#E68A3E] font-medium">
              {quadrantLabel(current.priority)}
            </span>
            {current.dueDate && (
              <span className="text-xs px-3 py-1 rounded-full bg-[#1A1512] text-[#9E9289] font-medium ml-2">
                Tenggat: {current.dueDate}
              </span>
            )}
            <h2 className="text-2xl sm:text-3xl font-bold text-[#F5EFEA] leading-snug my-6">
              {current.title}
            </h2>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={onStartTimer}
                className="px-6 py-3.5 bg-gradient-to-r from-[#E68A3E] to-[#C26820] text-white text-sm font-semibold rounded-2xl shadow-lg flex items-center gap-2"
              >
                <Timer className="w-4 h-4" /> Mulai Timer 25 Menit
              </button>
              <button
                onClick={() => onToggleTask(current.id)}
                className="px-6 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold rounded-2xl shadow-lg flex items-center gap-2"
              >
                <CheckCircle className="w-4 h-4" /> Selesai
              </button>
              {active.length > 1 && (
                <button
                  onClick={nextTask}
                  className="px-6 py-3.5 bg-[#1A1512] hover:bg-[#342C27] border border-[#3A302A] text-[#F5EFEA] text-sm font-semibold rounded-2xl flex items-center gap-2"
                >
                  <RefreshCw className="w-4 h-4" /> Ganti Tugas
                </button>
              )}
            </div>
          </div>
          <p className="text-xs text-[#9E9289] mt-6">
            Satu tugas selesai = satu langkah maju. Tidak perlu menyelesaikan semuanya hari ini.
          </p>
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center text-center bg-[#261F1B]/40 border border-[#2A231F] rounded-3xl p-8">
          <Focus className="w-12 h-12 text-[#E68A3E] mb-4" />
          <h2 className="text-lg font-bold text-[#F5EFEA] mb-2">Tidak ada tugas aktif</h2>
          <p className="text-sm text-[#9E9289]">
            Semua tugas sudah selesai, atau belum ada tugas. Tambahkan satu tugas kecil dulu — dari Brain Dump juga bisa.
          </p>
        </div>
      )}
    </div>
  );
};
