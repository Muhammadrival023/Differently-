import React, { useState } from 'react';
import { ArrowLeft, FileText, Sparkles, Trash2, CheckCircle, Plus } from 'lucide-react';
import { BrainDumpNote } from '../types';
import { showToast } from './Toast';

interface BrainDumpViewProps {
  notes: BrainDumpNote[];
  onAddNote: (note: Omit<BrainDumpNote, 'id' | 'timestamp'>) => void;
  onDeleteNote: (id: string) => void;
  onConvertNoteToTasks: (tasks: string[]) => void;
  onBack: () => void;
}

export const BrainDumpView: React.FC<BrainDumpViewProps> = ({
  notes,
  onAddNote,
  onDeleteNote,
  onConvertNoteToTasks,
  onBack,
}) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tag, setTag] = useState('Umum');
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    onAddNote({
      title: title.trim() || 'Catatan Pikiran',
      content: content.trim(),
      tag,
    });
    setTitle('');
    setContent('');
  };

  // Pecah catatan menjadi tugas mikro. Bila AI tidak tersedia (tanpa key /
  // offline / gagal), pecah secara lokal dari baris-baris catatan — jangan
  // biarkan pengguna pulang dengan tangan kosong.
  const breakdownOffline = (note: BrainDumpNote) => {
    const lines = note.content
      .split(/\n|;|•|- /)
      .map((s) => s.trim())
      .filter((s) => s.length >= 3)
      .slice(0, 8);
    if (lines.length === 0) {
      showToast('Catatan ini belum bisa dipecah — tulis isinya per baris agar mudah dipecah.');
      return;
    }
    onConvertNoteToTasks(lines);
    showToast(`AI belum aktif — dipecah lokal menjadi ${lines.length} tugas mikro dari baris catatanmu.`);
  };

  const handleGeminiBreakdown = async (note: BrainDumpNote) => {
    setLoadingId(note.id);
    try {
      const res = await fetch('/api/gemini/breakdown', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ noteText: `${note.title}: ${note.content}` }),
      });
      const data = await res.json();
      if (data.tasks && data.tasks.length > 0) {
        onConvertNoteToTasks(data.tasks);
        showToast(`Berhasil membuat ${data.tasks.length} tugas mikro dari catatan ini!`);
      } else if (data.error) {
        breakdownOffline(note);
      } else {
        showToast('Belum ada tugas mikro yang bisa dibuat dari catatan ini.');
      }
    } catch (err) {
      console.error(err);
      breakdownOffline(note);
    } finally {
      setLoadingId(null);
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
        <h1 className="text-xl font-bold text-[#F5EFEA]">Brain Dump — Kosongkan Kepala</h1>
      </div>

      {/* Note Editor Form */}
      <div className="bg-[#261F1B] border border-[#3A302A] rounded-3xl p-6 mb-8 shadow-xl">
        <h3 className="text-sm font-semibold text-[#F5EFEA] mb-4 flex items-center gap-2">
          <FileText className="w-4 h-4 text-[#E68A3E]" /> Tuliskan Apa Pun yang Ada di Pikiranmu
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Judul / Topik..."
              className="sm:col-span-2 bg-[#1A1512] border border-[#3A302A] rounded-xl px-4 py-3 text-sm text-[#F5EFEA] placeholder-[#9E9289] focus:outline-hidden focus:border-[#E68A3E]"
            />
            <input
              type="text"
              value={tag}
              onChange={(e) => setTag(e.target.value)}
              placeholder="Tag (misal: Ide, Kerja)"
              className="bg-[#1A1512] border border-[#3A302A] rounded-xl px-4 py-3 text-sm text-[#F5EFEA] placeholder-[#9E9289] focus:outline-hidden focus:border-[#E68A3E]"
            />
          </div>
          <textarea
            rows={4}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Tumpahkan semua ide, kekhawatiran, atau daftar tugas tanpa filter..."
            className="w-full bg-[#1A1512] border border-[#3A302A] rounded-xl p-4 text-sm text-[#F5EFEA] placeholder-[#9E9289] focus:outline-hidden focus:border-[#E68A3E]"
          />
          <div className="flex justify-end">
            <button
              type="submit"
              className="px-6 py-3 bg-gradient-to-r from-[#E68A3E] to-[#C26820] text-white text-xs font-semibold rounded-xl shadow-md hover:from-[#F2994A]"
            >
              Simpan ke Brain Dump
            </button>
          </div>
        </form>
      </div>

      {/* Notes List */}
      <div className="space-y-4">
        <p className="text-xs text-[#9E9289] px-1">
          {notes.length} catatan tersimpan • Tiap catatan bisa dipecah jadi tugas mikro — pakai AI bila aktif, atau dipecah lokal dari baris-baris catatanmu bila AI belum aktif.
        </p>
        {notes.length === 0 ? (
          <div className="text-center py-12 text-sm text-[#9E9289] bg-[#261F1B]/40 rounded-3xl border border-[#2A231F]">
            Belum ada catatan brain dump. Tumpahkan isi kepalamu di atas! ✨
          </div>
        ) : (
          notes.map(note => (
            <div
              key={note.id}
              className="bg-[#261F1B] border border-[#3A302A] rounded-2xl p-6 shadow-xl flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <h4 className="text-base font-bold text-[#F5EFEA]">{note.title}</h4>
                    <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-[#E68A3E]/20 text-[#E68A3E] font-medium">
                      {note.tag}
                    </span>
                  </div>
                  <span className="text-xs text-[#9E9289]">{note.timestamp}</span>
                </div>
                <p className="text-sm text-[#9E9289] whitespace-pre-line mb-4">{note.content}</p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-[#3A302A]">
                <button
                  onClick={() => handleGeminiBreakdown(note)}
                  disabled={loadingId === note.id}
                  className="px-4 py-2 bg-gradient-to-r from-[#E68A3E]/20 to-[#C26820]/20 hover:from-[#E68A3E]/30 text-[#E68A3E] border border-[#E68A3E]/40 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all disabled:opacity-50"
                >
                  <Sparkles className="w-4 h-4" />
                  {loadingId === note.id ? 'Memecah Tugas...' : 'Jadikan Tugas Mikro (AI)'}
                </button>
                <button
                  onClick={() => onDeleteNote(note.id)}
                  className="text-[#9E9289] hover:text-red-400 p-2"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
