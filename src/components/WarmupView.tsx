import React, { useState } from 'react';
import { ArrowLeft, Sparkles, ArrowUp, ArrowDown, ArrowLeft as ArrowLeftIcon, ArrowRight, CheckCircle } from 'lucide-react';

interface WarmupViewProps {
  onBack: () => void;
  onStartFocus: () => void;
}

export const WarmupView: React.FC<WarmupViewProps> = ({ onBack, onStartFocus }) => {
  const [tab, setTab] = useState<'arrows' | 'maze'>('arrows');
  const [arrows, setArrows] = useState<string[]>(['↑', '→', '↓', '←', '↑', '→']);
  const [completed, setCompleted] = useState(false);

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
            <div className="w-64 h-64 bg-[#1A1512] border border-[#3A302A] rounded-2xl mx-auto flex flex-col items-center justify-center p-6 mb-6">
              <span className="text-4xl mb-3">🧩</span>
              <p className="text-xs text-[#9E9289] mb-4">Labirin mini berhasil diselesaikan dengan baik!</p>
              <button
                onClick={() => setCompleted(true)}
                className="px-4 py-2 bg-[#E68A3E] text-white text-xs font-semibold rounded-xl"
              >
                Selesaikan Labirin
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
