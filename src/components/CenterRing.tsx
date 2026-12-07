import React, { useState } from 'react';
import {
  Menu, Calendar as CalendarIcon, Sparkles, CheckSquare, Clock,
  MessageSquarePlus, Plus, Flag, ArrowUp, CheckCircle, Trash2, Mic, Focus
} from 'lucide-react';
import { Task, TrackerItem } from '../types';

interface CenterRingProps {
  onOpenSidebar: () => void;
  tasks: Task[];
  onAddTask: (title: string, priority?: string) => void;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  trackers: TrackerItem[];
  setActiveTab: (tab: string) => void;
}

export const CenterRing: React.FC<CenterRingProps> = ({
  onOpenSidebar,
  tasks,
  onAddTask,
  onToggleTask,
  onDeleteTask,
  trackers,
  setActiveTab,
}) => {
  const [inputText, setInputText] = useState('');
  const completedTrackersCount = trackers.filter(t => t.completed).length;
  const allTrackersDone = completedTrackersCount === trackers.length;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    onAddTask(inputText.trim());
    setInputText('');
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 flex flex-col min-h-[calc(100vh-2rem)] justify-between">
      {/* Header */}
      <header className="flex items-center justify-between mb-6">
        <button
          onClick={onOpenSidebar}
          className="p-2.5 bg-[#261F1B] hover:bg-[#342C27] text-[#F5EFEA] rounded-2xl border border-[#3A302A] transition-colors shadow-xs flex items-center gap-2"
          aria-label="Menu"
        >
          <Menu className="w-5 h-5 text-[#E68A3E]" />
          <span className="hidden sm:inline text-xs font-semibold">Menu</span>
        </button>

        {/* Circular timer duration indicator in center */}
        <div 
          onClick={() => setActiveTab('timer')}
          className="cursor-pointer flex items-center gap-2 px-4 py-2 bg-[#261F1B] border border-[#3A302A] rounded-full hover:border-[#E68A3E]/50 transition-all shadow-inner"
        >
          <div className="w-6 h-6 rounded-full border-2 border-[#E68A3E] border-t-transparent animate-spin-slow flex items-center justify-center text-[10px] font-bold text-[#E68A3E]">
            60
          </div>
          <span className="text-xs font-medium text-[#F5EFEA]">Fokus 25m</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('calendar')}
            className="p-2.5 bg-[#261F1B] hover:bg-[#342C27] text-[#F5EFEA] rounded-2xl border border-[#3A302A] transition-colors"
            title="Kalender"
          >
            <CalendarIcon className="w-5 h-5 text-[#E68A3E]" />
          </button>
          <button
            onClick={() => setActiveTab('wheel')}
            className="p-2.5 bg-[#261F1B] hover:bg-[#342C27] text-[#F5EFEA] rounded-2xl border border-[#3A302A] transition-colors"
            title="Pilihkan untukku (Wheel)"
          >
            <Sparkles className="w-5 h-5 text-[#E68A3E]" />
          </button>
        </div>
      </header>

      {/* Status Banner */}
      {allTrackersDone ? (
        <div className="mb-6 bg-emerald-950/40 border border-emerald-800/60 rounded-2xl p-3.5 text-center text-emerald-200 text-xs font-medium flex items-center justify-center gap-2">
          <CheckCircle className="w-4 h-4 text-emerald-400" />
          <span>Semua tracker hari ini selesai ({completedTrackersCount}/{trackers.length})! Hebat sekali! 🌟</span>
        </div>
      ) : (
        <div className="mb-6 bg-[#261F1B]/70 border border-[#3A302A] rounded-2xl p-3 text-center text-[#9E9289] text-xs flex items-center justify-center gap-2">
          <span>Tracker hari ini: {completedTrackersCount}/{trackers.length} selesai. Yuk jaga hidrasi & ritme tubuh!</span>
        </div>
      )}

      {/* Center Ring Interface */}
      <div className="flex-1 flex flex-col items-center justify-center relative py-8">
        {/* Large circle with thin orange-amber border */}
        <div className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-full border-2 border-[#E68A3E]/40 flex flex-col items-center justify-center p-8 bg-gradient-to-b from-[#221B17]/80 to-[#1A1512]/90 shadow-2xl backdrop-blur-md">
          
          {/* 3 surrounding mode buttons */}
          <button
            onClick={() => setActiveTab('priorities')}
            className="absolute -top-5 left-1/2 -translate-x-1/2 w-12 h-12 bg-[#261F1B] hover:bg-[#342C27] border border-[#E68A3E]/50 rounded-full flex items-center justify-center text-[#E68A3E] shadow-lg transition-transform hover:scale-105"
            title="Mode Tambah Tugas (Checklist)"
          >
            <CheckSquare className="w-5 h-5" />
          </button>

          <button
            onClick={() => setActiveTab('timer')}
            className="absolute top-1/2 -left-5 -translate-y-1/2 w-12 h-12 bg-[#261F1B] hover:bg-[#342C27] border border-[#E68A3E]/50 rounded-full flex items-center justify-center text-[#E68A3E] shadow-lg transition-transform hover:scale-105"
            title="Mode Timer Fokus"
          >
            <Clock className="w-5 h-5" />
          </button>

          <button
            onClick={() => setActiveTab('braindump')}
            className="absolute top-1/2 -right-5 -translate-y-1/2 w-12 h-12 bg-[#261F1B] hover:bg-[#342C27] border border-[#E68A3E]/50 rounded-full flex items-center justify-center text-[#E68A3E] shadow-lg transition-transform hover:scale-105"
            title="Mode Brain Dump"
          >
            <MessageSquarePlus className="w-5 h-5" />
          </button>

          {/* Inside the circle: text input */}
          <div className="w-full text-center">
            <span className="text-xs uppercase tracking-widest text-[#9E9289] font-medium mb-2 block">
              Ruang Tenang ADHD
            </span>
            <form onSubmit={handleSubmit} className="w-full flex flex-col items-center gap-3">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Apa yang ada di pikiranmu?"
                className="w-full bg-transparent text-center text-[#F5EFEA] placeholder-[#9E9289]/60 text-lg md:text-xl font-medium focus:outline-hidden border-b border-[#3A302A] pb-2 focus:border-[#E68A3E] transition-colors"
              />
              <button
                type="submit"
                className="px-5 py-2.5 bg-gradient-to-r from-[#E68A3E] to-[#C26820] hover:from-[#F2994A] hover:to-[#E68A3E] text-white text-xs font-semibold rounded-full shadow-md transition-all flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" /> Tambah ke Daftar
              </button>
            </form>
          </div>
        </div>

        {/* Quick Task Feed below Center Ring */}
        <div className="w-full max-w-xl mt-8 space-y-2">
          <div className="flex items-center justify-between text-xs text-[#9E9289] px-2">
            <span>Tugas Aktif Hari Ini</span>
            <span>{tasks.filter(t => !t.completed).length} pending</span>
          </div>

          <div className="space-y-2 max-h-48 overflow-y-auto custom-scrollbar pr-1">
            {tasks.length === 0 ? (
              <div className="text-center py-6 text-xs text-[#9E9289] bg-[#261F1B]/40 rounded-2xl border border-[#2A231F]">
                Belum ada tugas. Ketik di lingkaran atas untuk mulai menulis! ✨
              </div>
            ) : (
              tasks.slice(0, 4).map(task => (
                <div 
                  key={task.id}
                  className="flex items-center justify-between p-3 bg-[#261F1B] hover:bg-[#2A231F] border border-[#3A302A] rounded-xl transition-colors"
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

      {/* Toolbar Bawah */}
      <footer className="mt-8 pt-4 border-t border-[#2A231F] flex items-center justify-between">
        <div className="flex items-center gap-1 sm:gap-3 text-[#9E9289]">
          <button 
            onClick={() => setActiveTab('braindump')}
            className="p-2.5 hover:text-[#F5EFEA] hover:bg-[#261F1B] rounded-xl transition-colors"
            title="Inbox / Brain Dump"
          >
            <Mic className="w-5 h-5" />
          </button>
          <button 
            onClick={() => setActiveTab('calendar')}
            className="p-2.5 hover:text-[#F5EFEA] hover:bg-[#261F1B] rounded-xl transition-colors"
            title="Tanggal & Kalender"
          >
            <CalendarIcon className="w-5 h-5" />
          </button>
          <button 
            onClick={() => setActiveTab('priorities')}
            className="p-2.5 hover:text-[#F5EFEA] hover:bg-[#261F1B] rounded-xl transition-colors"
            title="Prioritas Matriks"
          >
            <Flag className="w-5 h-5" />
          </button>
          <button 
            onClick={() => setActiveTab('timer')}
            className="p-2.5 hover:text-[#F5EFEA] hover:bg-[#261F1B] rounded-xl transition-colors"
            title="Timer Pomodoro"
          >
            <Clock className="w-5 h-5" />
          </button>
          <button 
            onClick={() => setActiveTab('focus')}
            className="p-2.5 hover:text-[#F5EFEA] hover:bg-[#261F1B] rounded-xl transition-colors"
            title="Mode Fokus — Satu Tugas Saja"
          >
            <Focus className="w-5 h-5" />
          </button>
        </div>

        <button
          onClick={() => {
            if (inputText.trim()) {
              onAddTask(inputText.trim());
              setInputText('');
            }
          }}
          className="px-6 py-3 bg-gradient-to-r from-[#E68A3E] to-[#C26820] hover:from-[#F2994A] hover:to-[#E68A3E] text-white text-sm font-semibold rounded-2xl shadow-lg transition-all flex items-center gap-2"
        >
          <ArrowUp className="w-4 h-4" /> Tambah Cepat
        </button>
      </footer>
    </div>
  );
};
