import React from 'react';
import { ArrowLeft, Archive, CheckCircle, PartyPopper } from 'lucide-react';
import { Task } from '../types';

interface DonePileViewProps {
  tasks: Task[];
  completedCount: number;
  onBack: () => void;
}

// "Done Pile" — tumpukan hal yang SUDAH selesai. Bukan daftar yang belum
// selesai: semua tugas yang selesai terkumpul di satu tempat yang bisa
// dilihat saat hari terasa berat. Pasangan alami gamifikasi: Done Pile
// menampilkan bukti, Sticker Book memberi perayaan.
export const DonePileView: React.FC<DonePileViewProps> = ({
  tasks,
  completedCount,
  onBack,
}) => {
  const done = tasks.filter((t) => t.completed);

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
          <Archive className="w-5 h-5 text-[#E68A3E]" /> Done Pile
        </h1>
      </div>

      <div className="bg-gradient-to-br from-[#261F1B] to-[#221B17] border border-[#E68A3E]/30 rounded-3xl p-8 mb-8 shadow-xl text-center">
        <PartyPopper className="w-10 h-10 text-[#E68A3E] mx-auto mb-3" />
        <p className="text-4xl font-bold text-[#F5EFEA]">{completedCount}</p>
        <p className="text-sm text-[#9E9289] mt-1">
          penyelesaian tercatat sejak kamu mulai memakai Differently
        </p>
        <p className="text-xs text-[#F5EFEA]/80 mt-4 leading-relaxed max-w-md mx-auto">
          Ini bukan daftar yang belum selesai — ini bukti bahwa kamu sudah
          menyelesaikan banyak hal, bahkan di hari yang terasa berat.
        </p>
      </div>

      <div className="space-y-3">
        {done.length === 0 ? (
          <div className="text-center py-12 text-sm text-[#9E9289] bg-[#261F1B]/40 rounded-3xl border border-[#2A231F]">
            Belum ada tugas selesai di daftar saat ini. Selesaikan satu tugas
            kecil — sekecil apa pun — dan ia akan muncul di sini. 🌟
          </div>
        ) : (
          done.map((t) => (
            <div
              key={t.id}
              className="flex items-center gap-3 p-4 bg-[#261F1B] border border-[#3A302A] rounded-2xl shadow-md"
            >
              <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
              <span className="text-sm text-[#F5EFEA] line-through decoration-[#9E9289]">
                {t.title}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
