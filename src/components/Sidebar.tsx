import React from 'react';
import {
  Brain, Clock, ListTodo, Grid2X2, CheckCircle2, FileText, Sparkles,
  Compass, Heart, PhoneCall, HelpCircle, Plus, Award, X, Calendar as CalendarIcon,
  Focus, Smile, Archive, LifeBuoy, Download
} from 'lucide-react';
import { Sticker, Project } from '../types';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  userLevel: number;
  completedCount: number;
  streak: number;
  activeDaysCount: number;
  stickers: Sticker[];
  projects: Project[];
  onOpenStickerBook: () => void;
  onOpenTutorial: () => void;
  onOpenNewProject: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  onClose,
  activeTab,
  setActiveTab,
  userLevel,
  completedCount,
  streak,
  activeDaysCount,
  stickers,
  projects,
  onOpenStickerBook,
  onOpenTutorial,
  onOpenNewProject,
}) => {
  const unlockedStickersCount = stickers.filter(s => s.unlocked).length;
  const progressPercent = Math.min(100, (completedCount % 5) * 20);

  const menuItems = [
    { id: 'home', label: 'Layar Utama', icon: Brain },
    { id: 'timer', label: 'Timer Fokus & Pomodoro', icon: Clock },
    { id: 'focus', label: 'Mode Fokus — Satu Tugas', icon: Focus },
    { id: 'routines', label: 'Rutinitas', icon: ListTodo },
    { id: 'priorities', label: 'Prioritas (Matriks)', icon: Grid2X2 },
    { id: 'trackers', label: 'Tracker Harian', icon: CheckCircle2 },
    { id: 'braindump', label: 'Brain Dump', icon: FileText },
    { id: 'wheel', label: 'Pilihkan untukku', icon: Sparkles },
    { id: 'timeawareness', label: 'Rasa Waktu', icon: Compass },
    { id: 'warmup', label: 'Nyalakan (Warm-up)', icon: Sparkles },
    { id: 'calendar', label: 'Kalender', icon: CalendarIcon },
    { id: 'emotions', label: 'Jurnal Emosi 1 Menit', icon: Smile },
    { id: 'donepile', label: 'Done Pile', icon: Archive },
    { id: 'articles', label: 'Artikel Harian ADHD', icon: FileText },
    { id: 'explore', label: 'Eksplorasi ADHD (Live & Arsip)', icon: Sparkles },
    { id: 'aicompanion', label: 'Teman AI (Edukasi & Curhat)', icon: Heart },
    { id: 'coaching', label: 'ADHD Coaching', icon: PhoneCall },
    { id: 'help', label: 'Pusat Bantuan', icon: LifeBuoy },
    { id: 'backup', label: 'Ekspor & Cadangan Data', icon: Download },
    { id: 'tutorial', label: 'Tutorial Interaktif', icon: HelpCircle },
  ];

  return (
    <>
      {/* Backdrop for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 md:hidden backdrop-blur-xs"
          onClick={onClose}
        />
      )}

      <aside className={`
        fixed top-0 left-0 bottom-0 z-50 w-80 bg-[#1A1512] border-r border-[#2A231F] flex flex-col
        transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        {/* Profile & Gamification Header */}
        <div className="p-5 border-b border-[#2A231F] bg-[#221B17]">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#E68A3E] to-[#C26820] flex items-center justify-center text-white font-bold text-lg shadow-md">
                RZ
              </div>
              <div>
                <h2 className="text-[#F5EFEA] font-semibold text-base">Rival Zamzam</h2>
                <span className="text-xs text-[#E68A3E] font-medium flex items-center gap-1">
                  <Award className="w-3.5 h-3.5" /> Level {userLevel} • Pejuang Fokus
                </span>
              </div>
            </div>
            <button 
              onClick={onClose}
              className="md:hidden text-[#9E9289] hover:text-[#F5EFEA] p-1.5 rounded-xl hover:bg-[#2A231F]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Progress Bar & Sticker Book Trigger */}
          <div className="mt-3 pt-3 border-t border-[#2A231F]/60">
            <div className="flex items-center justify-between text-xs text-[#9E9289] mb-1.5">
              <span>Progres Level</span>
              <span className="text-[#F5EFEA] font-medium">{completedCount % 5}/5 tugas</span>
            </div>
            <div className="w-full bg-[#2A231F] h-2 rounded-full overflow-hidden mb-3">
              <div 
                className="bg-gradient-to-r from-[#E68A3E] to-[#F2994A] h-full transition-all duration-500 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <button
              onClick={onOpenStickerBook}
              className="w-full py-2 px-3 bg-[#2A231F] hover:bg-[#342C27] text-[#F5EFEA] rounded-xl text-xs font-medium flex items-center justify-between transition-colors border border-[#3A302A]"
            >
              <span className="flex items-center gap-2">
                <span className="text-base">🎁</span> Buku Stiker Koleksi
              </span>
              <span className="bg-[#E68A3E]/20 text-[#E68A3E] px-2 py-0.5 rounded-full font-bold">
                {unlockedStickersCount}/{stickers.length}
              </span>
            </button>

            {/* Streak Lembut: rangkaian hari aktif tanpa hukuman. Putus
                sehari tidak menghapus progres — total hari aktif tetap
                tersimpan, dan kembali kapan saja tetap dihitung. */}
            <div className="mt-3 bg-[#1A1512] border border-[#3A302A] rounded-xl px-3 py-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#9E9289]">🌿 Rangkaian lembut</span>
                <span className="text-[#F5EFEA] font-semibold">
                  {streak > 0 ? `${streak} hari` : 'mulai hari ini'}
                </span>
              </div>
              <p className="text-[11px] text-[#9E9289]/80 mt-1 leading-relaxed">
                {activeDaysCount} hari aktif tercatat. Putus sehari? Tidak apa-apa — mulai lagi kapan saja.
              </p>
            </div>
          </div>
        </div>

        {/* Navigation Menu List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-1 custom-scrollbar">
          <div className="text-[11px] font-semibold tracking-wider text-[#9E9289] uppercase px-3 py-1.5">
            Menu Utama & Fokus
          </div>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  if (item.id === 'tutorial') {
                    onOpenTutorial();
                  } else {
                    setActiveTab(item.id);
                  }
                  if (window.innerWidth < 768) onClose();
                }}
                className={`
                  w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all
                  ${isActive 
                    ? 'bg-[#E68A3E]/15 text-[#F5EFEA] border border-[#E68A3E]/30 shadow-xs' 
                    : 'text-[#9E9289] hover:text-[#F5EFEA] hover:bg-[#261F1B]'
                  }
                `}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#E68A3E]' : 'text-[#9E9289]'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}

          <div className="pt-4 pb-2">
            <div className="flex items-center justify-between text-[11px] font-semibold tracking-wider text-[#9E9289] uppercase px-3 py-1.5">
              <span>Proyek</span>
              <button 
                onClick={onOpenNewProject}
                className="text-[#E68A3E] hover:underline flex items-center gap-0.5 text-xs font-normal"
              >
                <Plus className="w-3 h-3" /> Tambah
              </button>
            </div>
            <div className="space-y-1 mt-1 px-3">
              {/* Dulu: daftar proyek di sini hardcoded dan tidak pernah
                  berubah walau pengguna menambah proyek baru. */}
              {projects.map((proj) => (
                <button
                  key={proj.id}
                  onClick={() => { setActiveTab('projects'); if (window.innerWidth < 768) onClose(); }}
                  className="w-full text-xs text-[#9E9289] hover:text-[#F5EFEA] py-1 flex items-center gap-2 text-left"
                >
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: proj.color }}></span>
                  {proj.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="p-4 border-t border-[#2A231F] text-center text-xs text-[#9E9289]/70">
          Differently v1.0.0 • Ruang Aman ADHD
        </div>
      </aside>
    </>
  );
};
