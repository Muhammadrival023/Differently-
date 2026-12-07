import React, { useState } from 'react';
import { ArrowLeft, Calendar as CalendarIcon, Plus, CheckCircle } from 'lucide-react';
import { Task } from '../types';

interface CalendarViewProps {
  tasks: Task[];
  onAddTask: (title: string, priority?: string, dueDate?: string) => void;
  onBack: () => void;
}

export const CalendarView: React.FC<CalendarViewProps> = ({ tasks, onAddTask, onBack }) => {
  const [selectedDate, setSelectedDate] = useState('2026-12-02');
  const [taskTitle, setTaskTitle] = useState('');

  const handleAddDateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;
    onAddTask(taskTitle.trim(), 'important-urgent', selectedDate);
    setTaskTitle('');
  };

  const daysInMonth = Array.from({ length: 31 }, (_, i) => i + 1);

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
          <h3 className="text-base font-bold text-[#F5EFEA]">Desember 2026</h3>
          <span className="text-xs text-[#E68A3E] font-medium">Hari ini: 02 Des 2026</span>
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-7 gap-2 text-center mb-6">
          {['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'].map(d => (
            <div key={d} className="text-xs font-semibold text-[#9E9289] py-1">{d}</div>
          ))}
          {daysInMonth.map(day => {
            const dateStr = `2026-12-${String(day).padStart(2, '0')}`;
            const isSelected = selectedDate === dateStr;
            return (
              <button
                key={day}
                onClick={() => setSelectedDate(dateStr)}
                className={`p-3 rounded-xl text-xs font-medium transition-colors ${
                  isSelected 
                    ? 'bg-[#E68A3E] text-white shadow-md' 
                    : 'bg-[#1A1512] text-[#F5EFEA] hover:bg-[#342C27]'
                }`}
              >
                {day}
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
    </div>
  );
};
