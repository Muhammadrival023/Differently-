import React, { useState } from 'react';
import { ArrowLeft, Heart, Trash2, TrendingUp, HeartHandshake } from 'lucide-react';
import { EmotionEntry } from '../types';

interface EmotionJournalViewProps {
  entries: EmotionEntry[];
  onAddEmotion: (entry: Omit<EmotionEntry, 'id' | 'date' | 'time'>) => void;
  onDeleteEmotion: (id: string) => void;
  onOpenHelp: () => void;
  onBack: () => void;
}

// Jurnal Emosi 1 Menit: satu menit, tiga baris — apa yang dirasakan dan apa
// pemicunya. Hanya mencatat dan menampilkan pola; TIDAK memberi label
// diagnosis ("kamu depresi", "kamu cemas") dan TIDAK memberi saran terapi.
// Bila pengguna menulis hal yang mengkhawatirkan, arahkan ke Pusat Bantuan.
const EMOTIONS = ['Tenang', 'Senang', 'Semangat', 'Lelah', 'Cemas', 'Marah', 'Sedih', 'Kewalahan', 'Bosan', 'Bersyukur'];

export const EmotionJournalView: React.FC<EmotionJournalViewProps> = ({
  entries,
  onAddEmotion,
  onDeleteEmotion,
  onOpenHelp,
  onBack,
}) => {
  const [emotion, setEmotion] = useState('Tenang');
  const [trigger, setTrigger] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trigger.trim()) return;
    onAddEmotion({ emotion, trigger: trigger.trim() });
    setTrigger('');
  };

  // Pola 7 hari terakhir: hitung per perasaan (hanya hitungan, tanpa tafsir).
  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);
  const weekKey = (d: Date) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const recent = entries.filter((e) => e.date >= weekKey(weekAgo));
  const counts = new Map<string, number>();
  recent.forEach((e) => counts.set(e.emotion, (counts.get(e.emotion) ?? 0) + 1));
  const top = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3);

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
          <Heart className="w-5 h-5 text-[#E68A3E]" /> Jurnal Emosi 1 Menit
        </h1>
      </div>

      <p className="text-xs text-[#9E9289] leading-relaxed mb-6 bg-[#221B17] border border-[#3A302A] rounded-2xl p-4">
        Satu menit, tiga baris: apa yang kamu rasakan, dan apa pemicunya.
        Jurnal ini hanya mencatat — tidak menilai dan tidak mendiagnosis.
        Bila yang kamu tulis terasa berat atau mengkhawatirkan,{' '}
        <button onClick={onOpenHelp} className="text-[#E68A3E] font-semibold hover:underline">
          lihat Pusat Bantuan
        </button>
        .
      </p>

      {/* Form */}
      <div className="bg-[#261F1B] border border-[#3A302A] rounded-3xl p-6 mb-8 shadow-xl">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <span className="text-xs font-semibold text-[#F5EFEA] block mb-2">Apa yang kamu rasakan sekarang?</span>
            <div className="flex flex-wrap gap-2">
              {EMOTIONS.map((emo) => (
                <button
                  key={emo}
                  type="button"
                  onClick={() => setEmotion(emo)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                    emotion === emo ? 'bg-[#E68A3E] text-white shadow-md' : 'bg-[#1A1512] text-[#9E9289] hover:text-[#F5EFEA]'
                  }`}
                >
                  {emo}
                </button>
              ))}
            </div>
          </div>
          <input
            type="text"
            value={trigger}
            onChange={(e) => setTrigger(e.target.value)}
            placeholder="Pemicunya apa? (misal: rapat dadakan, tugas menumpuk, kurang tidur)"
            className="w-full bg-[#1A1512] border border-[#3A302A] rounded-xl px-4 py-3 text-sm text-[#F5EFEA] placeholder-[#9E9289] focus:outline-hidden focus:border-[#E68A3E]"
          />
          <div className="flex justify-end">
            <button
              type="submit"
              className="px-6 py-3 bg-gradient-to-r from-[#E68A3E] to-[#C26820] text-white text-xs font-semibold rounded-xl shadow-md"
            >
              Simpan Catatan
            </button>
          </div>
        </form>
      </div>

      {/* Pola 7 hari */}
      {recent.length > 0 && (
        <div className="bg-[#261F1B] border border-[#3A302A] rounded-3xl p-6 mb-8 shadow-xl">
          <h3 className="text-sm font-bold text-[#F5EFEA] mb-3 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-[#E68A3E]" /> Pola 7 hari terakhir ({recent.length} catatan)
          </h3>
          <div className="flex flex-wrap gap-2">
            {top.map(([emo, n]) => (
              <span key={emo} className="text-xs px-3 py-1.5 rounded-full bg-[#1A1512] border border-[#3A302A] text-[#F5EFEA]">
                {emo}: {n}×
              </span>
            ))}
          </div>
          <p className="text-[11px] text-[#9E9289] mt-3">
            Ini hanya hitungan catatanmu sendiri — bukan penilaian apa pun tentang dirimu.
          </p>
        </div>
      )}

      {/* Daftar */}
      <div className="space-y-3">
        {entries.length === 0 ? (
          <div className="text-center py-12 text-sm text-[#9E9289] bg-[#261F1B]/40 rounded-3xl border border-[#2A231F]">
            Belum ada catatan emosi. Satu menit saja — apa yang kamu rasakan sekarang?
          </div>
        ) : (
          entries.map((e) => (
            <div
              key={e.id}
              className="flex items-center justify-between p-4 bg-[#261F1B] border border-[#3A302A] rounded-2xl shadow-md"
            >
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#E68A3E]/20 text-[#E68A3E] font-medium">
                    {e.emotion}
                  </span>
                  <span className="text-[11px] text-[#9E9289]">{e.date} • {e.time}</span>
                </div>
                <p className="text-sm text-[#F5EFEA]">{e.trigger}</p>
              </div>
              <button
                onClick={() => onDeleteEmotion(e.id)}
                className="text-[#9E9289] hover:text-red-400 p-2"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>

      <p className="text-[11px] text-[#9E9289] mt-8 flex items-start gap-2">
        <HeartHandshake className="w-4 h-4 text-[#E68A3E] shrink-0 mt-0.5" />
        Bila catatanmu sering berisi hal yang berat, kamu tidak harus menghadapinya
        sendirian — Pusat Bantuan menjelaskan kapan sebaiknya bicara dengan profesional.
      </p>
    </div>
  );
};
