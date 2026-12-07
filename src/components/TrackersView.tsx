import React, { useState } from 'react';
import { ArrowLeft, CheckCircle, Trash2, Droplets, Utensils, Pill, Sparkles } from 'lucide-react';
import { TrackerItem } from '../types';

interface TrackersViewProps {
  trackers: TrackerItem[];
  onToggleTracker: (id: string) => void;
  onAddTracker: (item: Omit<TrackerItem, 'id' | 'completed'>) => void;
  onDeleteTracker: (id: string) => void;
  onBack: () => void;
}

export const TrackersView: React.FC<TrackersViewProps> = ({
  trackers,
  onToggleTracker,
  onAddTracker,
  onDeleteTracker,
  onBack,
}) => {
  const [time, setTime] = useState('12:00');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<TrackerItem['category']>('water');
  const [filter, setFilter] = useState<'all' | TrackerItem['category']>('all');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddTracker({ time, title: title.trim(), category });
    setTitle('');
  };

  const quickAdd = (cat: TrackerItem['category'], defaultTitle: string) => {
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    onAddTracker({ time: timeStr, title: defaultTitle, category: cat });
  };

  const completedCount = trackers.filter(t => t.completed).length;
  const categoryLabel = (c: TrackerItem['category']) =>
    c === 'water' ? 'Air' : c === 'meal' ? 'Makan' : c === 'med' ? 'Obat / Vitamin' : c === 'snack' ? 'Camilan' : 'Kustom';
  const shownTrackers = filter === 'all' ? trackers : trackers.filter(t => t.category === filter);
  const filters: Array<'all' | TrackerItem['category']> = ['all', 'water', 'meal', 'med', 'snack', 'custom'];

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 flex flex-col min-h-screen">
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-[#9E9289] hover:text-[#F5EFEA] bg-[#261F1B] hover:bg-[#342C27] px-4 py-2 rounded-xl transition-colors border border-[#3A302A]"
        >
          <ArrowLeft className="w-4 h-4" /> Kembali
        </button>
        <div className="text-right">
          <h1 className="text-xl font-bold text-[#F5EFEA]">Tracker Kesehatan & Perawatan</h1>
          <p className="text-xs text-[#9E9289]">Selesai: {completedCount}/{trackers.length}</p>
        </div>
      </div>

      {/* Quick Add Bar */}
      <div className="bg-[#261F1B] border border-[#3A302A] rounded-3xl p-6 mb-8 shadow-xl">
        <h3 className="text-sm font-semibold text-[#F5EFEA] mb-4 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#E68A3E]" /> Pintasan Tambah Cepat
        </h3>
        <div className="flex flex-wrap gap-2.5 mb-6">
          <button
            onClick={() => quickAdd('water', 'Segelas air putih')}
            className="px-4 py-2 bg-[#1A1512] hover:bg-[#342C27] border border-[#3A302A] text-xs font-medium text-[#F5EFEA] rounded-xl flex items-center gap-2 transition-colors"
          >
            <Droplets className="w-4 h-4 text-blue-400" /> + Air
          </button>
          <button
            onClick={() => quickAdd('meal', 'Makan sehat / camilan bergizi')}
            className="px-4 py-2 bg-[#1A1512] hover:bg-[#342C27] border border-[#3A302A] text-xs font-medium text-[#F5EFEA] rounded-xl flex items-center gap-2 transition-colors"
          >
            <Utensils className="w-4 h-4 text-amber-400" /> + Makan / Camilan
          </button>
          <button
            onClick={() => quickAdd('med', 'Minum vitamin / obat')}
            className="px-4 py-2 bg-[#1A1512] hover:bg-[#342C27] border border-[#3A302A] text-xs font-medium text-[#F5EFEA] rounded-xl flex items-center gap-2 transition-colors"
          >
            <Pill className="w-4 h-4 text-emerald-400" /> + Obat / Vitamin
          </button>
        </div>

        <form onSubmit={handleAdd} className="grid grid-cols-1 sm:grid-cols-5 gap-4">
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="bg-[#1A1512] border border-[#3A302A] rounded-xl px-3 py-3 text-sm text-[#F5EFEA] focus:outline-hidden focus:border-[#E68A3E]"
          />
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Aktivitas kustom..."
            className="sm:col-span-2 bg-[#1A1512] border border-[#3A302A] rounded-xl px-4 py-3 text-sm text-[#F5EFEA] placeholder-[#9E9289] focus:outline-hidden focus:border-[#E68A3E]"
          />
          {/* Dulu: state kategori ada tapi tidak ada pemilihnya di form —
              semua tracker kustom diam-diam berkategori 'water'. */}
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as TrackerItem['category'])}
            className="bg-[#1A1512] border border-[#3A302A] rounded-xl px-3 py-3 text-sm text-[#F5EFEA] focus:outline-hidden focus:border-[#E68A3E]"
          >
            <option value="water">Kategori: Air</option>
            <option value="meal">Kategori: Makan</option>
            <option value="med">Kategori: Obat / Vitamin</option>
            <option value="snack">Kategori: Camilan</option>
            <option value="custom">Kategori: Kustom</option>
          </select>
          <button
            type="submit"
            className="px-5 py-3 bg-gradient-to-r from-[#E68A3E] to-[#C26820] text-white text-xs font-semibold rounded-xl shadow-md hover:from-[#F2994A]"
          >
            Tambah Tracker
          </button>
        </form>
      </div>

      {/* Tracker list */}
      <div className="flex flex-wrap gap-2 mb-4">
        {filters.map((f) => {
          const n = f === 'all' ? trackers.length : trackers.filter(t => t.category === f).length;
          return (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                filter === f ? 'bg-[#E68A3E] text-white' : 'bg-[#261F1B] text-[#9E9289] hover:text-[#F5EFEA] border border-[#3A302A]'
              }`}
            >
              {f === 'all' ? 'Semua' : categoryLabel(f)} ({n})
            </button>
          );
        })}
      </div>
      <div className="space-y-3">
        {shownTrackers.length === 0 ? (
          <div className="text-center py-8 text-xs text-[#9E9289] bg-[#261F1B]/40 rounded-2xl border border-[#2A231F]">
            Tidak ada tracker pada kategori ini.
          </div>
        ) : shownTrackers.map(item => (
          <div
            key={item.id}
            className="flex items-center justify-between p-4 bg-[#261F1B] border border-[#3A302A] rounded-2xl shadow-md hover:border-[#E68A3E]/40 transition-colors"
          >
            <div className="flex items-center gap-4">
              <button
                onClick={() => onToggleTracker(item.id)}
                className={`w-6 h-6 rounded-lg border flex items-center justify-center transition-colors ${
                  item.completed 
                    ? 'bg-[#E68A3E] border-[#E68A3E] text-white' 
                    : 'border-[#4A3D36] hover:border-[#E68A3E]'
                }`}
              >
                {item.completed && <CheckCircle className="w-4 h-4" />}
              </button>
              <div>
                <span className="text-xs font-mono text-[#E68A3E] font-medium block mb-0.5">{item.time}</span>
                <h4 className={`text-base font-medium ${item.completed ? 'line-through text-[#9E9289]' : 'text-[#F5EFEA]'}`}>
                  {item.title}
                </h4>
              </div>
            </div>
            <button
              onClick={() => onDeleteTracker(item.id)}
              className="text-[#9E9289] hover:text-red-400 p-2"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
