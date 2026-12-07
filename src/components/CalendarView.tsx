import React, { useState } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';
import { Task } from '../types';

interface CalendarViewProps {
  tasks: Task[];
  onAddTask: (title: string, priority?: string, dueDate?: string) => void;
  onToggleTask: (id: string) => void;
  onBack: () => void;
}

function localDateKey(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

const MONTH_NAMES = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

export const CalendarView: React.FC<CalendarViewProps> = ({ tasks, onAddTask, onToggleTask, onBack }) => {
  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [selectedDate, setSelectedDate] = useState(localDateKey(today));
  const [taskTitle, setTaskTitle] = useState('');

  const handleAddDateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;
    onAddTask(taskTitle.trim(), 'important-urgent', selectedDate);
    setTaskTitle('');
  };

  const shiftMonth = (delta: number) => {
    const d = new Date(viewYear, viewMonth + delta, 1);
    setViewYear(d.getFullYear());
    setViewMonth(d.getMonth());
  };

  // Kalender nyata: offset hari pertama + jumlah hari bulan berjalan.
  // Dulu: hardcoded Desember 2026, 31 kotak tanpa offset (1 Des 2026 itu
  // hari Selasa tapi digambar di kolom Minggu), tanpa navigasi bulan, dan
  // tanpa daftar tugas tanggal yang dipilih.
  const firstWeekday = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const cells: (number | null)[] = [
    ...Array<null>(firstWeekday).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  const todayKey = localDateKey(today);
  const selectedTasks = tasks.filter((t) => t.dueDate === selectedDate);

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 flex flex-col min-h-screen">
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-[#9E9289] hover:text-[#F5EFEA] bg-[#261F1B] hover:bg-[#342C27] px-4 py-2 rounded-xl transition-colors border border-[#3A302A]"
        >
          <ArrowLeft className="w-4 h-4" /> Kembali
        </button>
        <h1 className="text-xl font-bold text-[#F5EFEA]">Kalender & Penjadwalan</h1>
      </div>

      <div className="bg-[#261F1B] border border-[#3A302A] rounded-3xl p-6 mb-8 shadow-xl">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-base font-bold text-[#F5EFEA]">
            {MONTH_NAMES[viewMonth]} {viewYear}
          </h3>
          <div className="flex items-center gap-2">
            <span className="text-xs text-[#E68A3E] font-medium mr-1">
              Hari ini: {today.getDate()} {MONTH_NAMES[today.getMonth()]} {today.getFullYear()}
            </span>
            <button
              onClick={() => shiftMonth(-1)}
              className="p-2 bg-[#1A1512] hover:bg-[#342C27] border border-[#3A302A] rounded-xl text-[#F5EFEA]"
              aria-label="Bulan sebelumnya"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => { setViewYear(today.getFullYear()); setViewMonth(today.getMonth()); setSelectedDate(todayKey); }}
              className="px-3 py-2 bg-[#1A1512] hover:bg-[#342C27] border border-[#3A302A] rounded-xl text-xs text-[#F5EFEA]"
            >
              Hari Ini
            </button>
            <button
              onClick={() => shiftMonth(1)}
              className="p-2 bg-[#1A1512] hover:bg-[#342C27] border border-[#3A302A] rounded-xl text-[#F5EFEA]"
              aria-label="Bulan berikutnya"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-7 gap-2 text-center mb-6">
          {['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'].map(d => (
            <div key={d} className="text-xs font-semibold text-[#9E9289] py-1">{d}</div>
          ))}
          {cells.map((day, idx) => {
            if (day === null) return <div key={`empty-${idx}`} />;
            const dateStr = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            const isSelected = selectedDate === dateStr;
            const isToday = todayKey === dateStr;
            const hasTasks = tasks.some((t) => t.dueDate === dateStr);
            return (
              <button
                key={day}
                onClick={() => setSelectedDate(dateStr)}
                className={`p-3 rounded-xl text-xs font-medium transition-colors relative ${
                  isSelected
                    ? 'bg-[#E68A3E] text-white shadow-md'
                    : isToday
                      ? 'bg-[#E68A3E]/20 border border-[#E68A3E] text-[#F5EFEA]'
                      : 'bg-[#1A1512] text-[#F5EFEA] hover:bg-[#342C27]'
                }`}
              >
                {day}
                {hasTasks && (
                  <span className={`absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-white' : 'bg-[#E68A3E]'}`} />
                )}
              </button>
            );
          })}
        </div>

        <form onSubmit={handleAddDateTask} className="pt-4 border-t border-[#3A302A] flex gap-3">
          <input
            type="text"
            value={taskTitle}
            onChange={(e) => setTaskTitle(e.target.value)}
            placeholder={`Tambah tugas untuk tanggal ${selectedDate}...`}
            className="flex-1 bg-[#1A1512] border border-[#3A302A] rounded-xl px-4 py-3 text-sm text-[#F5EFEA] placeholder-[#9E9289] focus:outline-hidden focus:border-[#E68A3E]"
          />
          <button
            type="submit"
            className="px-6 py-3 bg-gradient-to-r from-[#E68A3E] to-[#C26820] text-white text-xs font-semibold rounded-xl shadow-md hover:from-[#F2994A]"
          >
            + Tambah
          </button>
        </form>
      </div>

      {/* Tugas pada tanggal yang dipilih — dulu tidak ditampilkan sama sekali */}
      <div className="bg-[#261F1B] border border-[#3A302A] rounded-3xl p-6 shadow-xl">
        <h3 className="text-base font-bold text-[#F5EFEA] mb-4">
          Tugas tanggal {selectedDate}
        </h3>
        {selectedTasks.length === 0 ? (
          <p className="text-sm text-[#9E9289]">Belum ada tugas pada tanggal ini. Tambahkan lewat form di atas.</p>
        ) : (
          <div className="space-y-2.5">
            {selectedTasks.map((task) => (
              <div
                key={task.id}
                className="flex items-center gap-3 p-3 bg-[#1A1512] border border-[#3A302A] rounded-xl"
              >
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
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
