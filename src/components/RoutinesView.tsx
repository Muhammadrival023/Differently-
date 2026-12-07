import React, { useState } from 'react';
import { ArrowLeft, Plus, CheckCircle, Clock, ListTodo, Trash2 } from 'lucide-react';
import { Routine } from '../types';

interface RoutinesViewProps {
  routines: Routine[];
  onAddRoutine: (routine: Omit<Routine, 'id' | 'completedToday'>) => void;
  onToggleRoutine: (id: string) => void;
  onDeleteRoutine: (id: string) => void;
  onBack: () => void;
}

export const RoutinesView: React.FC<RoutinesViewProps> = ({
  routines,
  onAddRoutine,
  onToggleRoutine,
  onDeleteRoutine,
  onBack,
}) => {
  const [title, setTitle] = useState('');
  const [type, setType] = useState<'todo' | 'timer'>('todo');
  const [time, setTime] = useState('08:00');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddRoutine({
      title: title.trim(),
      type,
      frequency: 'daily',
      time,
    });
    setTitle('');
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
        <h1 className="text-xl font-bold text-[#F5EFEA]">Rutinitas Harian ADHD</h1>
      </div>

      {/* Add Routine Form */}
      <div className="bg-[#261F1B] border border-[#3A302A] rounded-3xl p-6 mb-8 shadow-xl">
        <h3 className="text-sm font-semibold text-[#F5EFEA] mb-4 flex items-center gap-2">
          <ListTodo className="w-4 h-4 text-[#E68A3E]" /> Tambah Rutinitas Baru
        </h3>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Nama rutinitas (misal: Minum vitamin & peregangan)"
            className="sm:col-span-2 bg-[#1A1512] border border-[#3A302A] rounded-xl px-4 py-3 text-sm text-[#F5EFEA] placeholder-[#9E9289] focus:outline-hidden focus:border-[#E68A3E]"
          />
          <div className="flex items-center gap-2">
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="bg-[#1A1512] border border-[#3A302A] rounded-xl px-3 py-3 text-sm text-[#F5EFEA] focus:outline-hidden focus:border-[#E68A3E] w-full"
            />
            <button
              type="submit"
              className="px-5 py-3 bg-gradient-to-r from-[#E68A3E] to-[#C26820] text-white text-xs font-semibold rounded-xl shadow-md whitespace-nowrap hover:from-[#F2994A]"
            >
              Simpan
            </button>
          </div>
        </form>
      </div>

      {/* Routine list */}
      <div className="space-y-3">
        {routines.length === 0 ? (
          <div className="text-center py-12 text-sm text-[#9E9289] bg-[#261F1B]/40 rounded-3xl border border-[#2A231F]">
            Belum ada rutinitas yang diatur. Tambahkan di atas! 🌟
          </div>
        ) : (
          routines.map(routine => (
            <div
              key={routine.id}
              className="flex items-center justify-between p-4 bg-[#261F1B] border border-[#3A302A] rounded-2xl shadow-md hover:border-[#E68A3E]/40 transition-colors"
            >
              <div className="flex items-center gap-4">
                <button
                  onClick={() => onToggleRoutine(routine.id)}
                  className={`w-6 h-6 rounded-lg border flex items-center justify-center transition-colors ${
                    routine.completedToday 
                      ? 'bg-[#E68A3E] border-[#E68A3E] text-white' 
                      : 'border-[#4A3D36] hover:border-[#E68A3E]'
                  }`}
                >
                  {routine.completedToday && <CheckCircle className="w-4 h-4" />}
                </button>
                <div>
                  <h4 className={`text-base font-medium ${routine.completedToday ? 'line-through text-[#9E9289]' : 'text-[#F5EFEA]'}`}>
                    {routine.title}
                  </h4>
                  <span className="text-xs text-[#9E9289] flex items-center gap-1 mt-0.5">
                    <Clock className="w-3.5 h-3.5 text-[#E68A3E]" /> {routine.time} • Harian
                  </span>
                </div>
              </div>
              <button
                onClick={() => onDeleteRoutine(routine.id)}
                className="text-[#9E9289] hover:text-red-400 p-2"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
