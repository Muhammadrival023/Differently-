import React, { useState } from 'react';
import { ArrowLeft, Plus, CheckCircle, Trash2, Grid2X2 } from 'lucide-react';
import { Task } from '../types';

interface PrioritiesViewProps {
  tasks: Task[];
  onAddTask: (title: string, priority?: string, dueDate?: string) => void;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onBack: () => void;
}

export const PrioritiesView: React.FC<PrioritiesViewProps> = ({
  tasks,
  onAddTask,
  onToggleTask,
  onDeleteTask,
  onBack,
}) => {
  const [newTitle, setNewTitle] = useState('');
  const [selectedQuadrant, setSelectedQuadrant] = useState<Task['priority']>('important-urgent');
  const [dueDate, setDueDate] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onAddTask(newTitle.trim(), selectedQuadrant, dueDate || undefined);
    setNewTitle('');
    setDueDate('');
  };

  const quadrants = [
    { id: 'important-urgent', title: 'Penting & Mendesak', subtitle: 'Lakukan sekarang juga', color: 'border-red-500/40 bg-red-950/20' },
    { id: 'important-not-urgent', title: 'Penting, Tidak Mendesak', subtitle: 'Jadwalkan dengan tenang', color: 'border-emerald-500/40 bg-emerald-950/20' },
    { id: 'not-important-urgent', title: 'Tidak Penting, Mendesak', subtitle: 'Delegasikan jika bisa', color: 'border-amber-500/40 bg-amber-950/20' },
    { id: 'not-important-not-urgent', title: 'Tidak Penting & Tidak Mendesak', subtitle: 'Singkirkan sementara', color: 'border-slate-500/40 bg-slate-900/40' },
  ];

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8 flex flex-col min-h-screen">
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-[#9E9289] hover:text-[#F5EFEA] bg-[#261F1B] hover:bg-[#342C27] px-4 py-2 rounded-xl transition-colors border border-[#3A302A]"
        >
          <ArrowLeft className="w-4 h-4" /> Kembali
        </button>
        <h1 className="text-xl font-bold text-[#F5EFEA]">Matriks Prioritas Eisenhower</h1>
      </div>

      {/* Ringkasan: mulai dari mana */}
      <div className="bg-[#221B17] border border-[#E68A3E]/30 rounded-2xl px-5 py-3.5 mb-8 text-xs text-[#9E9289] leading-relaxed">
        Satu layar, empat kuadran — mana yang penting, mana yang cuma mendesak.{' '}
        {tasks.filter(t => !t.completed && t.priority === 'important-urgent').length > 0
          ? `Mulai dari kuadran Penting & Mendesak (${tasks.filter(t => !t.completed && t.priority === 'important-urgent').length} tugas menunggu).`
          : 'Tidak ada yang mendesak saat ini — kuadran Penting, Tidak Mendesak adalah tempat terbaik untuk bekerja dengan tenang.'}
      </div>

      {/* Add Task bar */}
      <div className="bg-[#261F1B] border border-[#3A302A] rounded-3xl p-6 mb-8 shadow-xl">
        <form onSubmit={handleAdd} className="grid grid-cols-1 sm:grid-cols-5 gap-4">
          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Tambah tugas baru..."
            className="sm:col-span-2 bg-[#1A1512] border border-[#3A302A] rounded-xl px-4 py-3 text-sm text-[#F5EFEA] placeholder-[#9E9289] focus:outline-hidden focus:border-[#E68A3E]"
          />
          <select
            value={selectedQuadrant}
            onChange={(e) => setSelectedQuadrant(e.target.value as any)}
            className="bg-[#1A1512] border border-[#3A302A] rounded-xl px-3 py-3 text-sm text-[#F5EFEA] focus:outline-hidden focus:border-[#E68A3E]"
          >
            <option value="important-urgent">Penting & Mendesak</option>
            <option value="important-not-urgent">Penting, Tidak Mendesak</option>
            <option value="not-important-urgent">Tidak Penting, Mendesak</option>
            <option value="not-important-not-urgent">Tidak Penting & Tidak Mendesak</option>
          </select>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            title="Tenggat (opsional)"
            className="bg-[#1A1512] border border-[#3A302A] rounded-xl px-3 py-3 text-sm text-[#F5EFEA] focus:outline-hidden focus:border-[#E68A3E]"
          />
          <button
            type="submit"
            className="px-5 py-3 bg-gradient-to-r from-[#E68A3E] to-[#C26820] text-white text-xs font-semibold rounded-xl shadow-md hover:from-[#F2994A]"
          >
            Tambah Tugas
          </button>
        </form>
      </div>

      {/* 2x2 Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {quadrants.map(q => {
          const qTasks = tasks.filter(t => (t.priority || 'important-urgent') === q.id);
          return (
            <div key={q.id} className={`border ${q.color} rounded-3xl p-6 flex flex-col justify-between shadow-xl`}>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-base font-bold text-[#F5EFEA]">{q.title}</h3>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-[#1A1512] text-[#9E9289] font-medium">
                    {qTasks.length}
                  </span>
                </div>
                <p className="text-xs text-[#9E9289] mb-4">{q.subtitle}</p>

                <div className="space-y-2.5 max-h-64 overflow-y-auto custom-scrollbar pr-1">
                  {qTasks.length === 0 ? (
                    <div className="text-center py-6 text-xs text-[#9E9289] bg-[#1A1512]/40 rounded-2xl border border-[#2A231F]">
                      Belum ada tugas di kuadran ini.
                    </div>
                  ) : (
                    qTasks.map(task => (
                      <div
                        key={task.id}
                        className="flex items-center justify-between p-3 bg-[#1A1512] border border-[#3A302A] rounded-xl hover:border-[#E68A3E]/30 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => onToggleTask(task.id)}
                            className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${
                              task.completed 
                                ? 'bg-[#E68A3E] border-[#E68A3E] text-white' 
                                : 'border-[#4A3D36] hover:border-[#E68A3E]'
                            }`}
                          >
                            {task.completed && <CheckCircle className="w-3.5 h-3.5" />}
                          </button>
                          <span className={`text-sm ${task.completed ? 'line-through text-[#9E9289]' : 'text-[#F5EFEA]'}`}>
                            {task.title}
                          </span>
                          {task.dueDate && (
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#1A1512] text-[#E68A3E] font-medium shrink-0">
                              {task.dueDate}
                            </span>
                          )}
                        </div>
                        <button
                          onClick={() => onDeleteTask(task.id)}
                          className="text-[#9E9289] hover:text-red-400 p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
