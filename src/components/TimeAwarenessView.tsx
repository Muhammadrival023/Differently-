import React, { useState, useEffect } from 'react';
import { ArrowLeft, Compass, Sun, Moon, Clock, CheckCircle } from 'lucide-react';
import { TrackerItem } from '../types';

interface TimeAwarenessViewProps {
  trackers: TrackerItem[];
  onBack: () => void;
}

export const TimeAwarenessView: React.FC<TimeAwarenessViewProps> = ({ trackers, onBack }) => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = currentTime.getHours();
  const minutes = currentTime.getMinutes();
  const isNight = hours < 6 || hours > 18;
  const dayProgress = ((hours * 60 + minutes) / (24 * 60)) * 100;

  // Tracker berikutnya hari ini (berdasarkan jam, yang belum selesai).
  const nowMinutes = hours * 60 + minutes;
  const upcoming = trackers
    .filter((t) => !t.completed)
    .map((t) => {
      const [h, m] = t.time.split(':').map(Number);
      return { item: t, at: h * 60 + m };
    })
    .filter((x) => x.at >= nowMinutes)
    .sort((a, b) => a.at - b.at)[0];

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 flex flex-col min-h-screen">
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-[#9E9289] hover:text-[#F5EFEA] bg-[#261F1B] hover:bg-[#342C27] px-4 py-2 rounded-xl transition-colors border border-[#3A302A]"
        >
          <ArrowLeft className="w-4 h-4" /> Kembali
        </button>
        <h1 className="text-xl font-bold text-[#F5EFEA]">Rasa Waktu (Visual Time Awareness)</h1>
      </div>

      <div className="bg-[#261F1B] border border-[#3A302A] rounded-3xl p-8 mb-8 shadow-xl text-center">
        <div className="flex items-center justify-center gap-3 mb-4 text-[#E68A3E]">
          {isNight ? <Moon className="w-8 h-8" /> : <Sun className="w-8 h-8" />}
          <span className="text-3xl sm:text-4xl font-bold font-mono text-[#F5EFEA]">
            {String(hours).padStart(2, '0')}:{String(minutes).padStart(2, '0')}:{String(currentTime.getSeconds()).padStart(2, '0')}
          </span>
        </div>
        <p className="text-xs text-[#9E9289] mb-6">
          Posisi waktu hari ini: {Math.round(dayProgress)}% terlewati. Waktu mengalir dengan tenang.
          {upcoming
            ? ` Berikutnya: ${upcoming.item.title} pukul ${upcoming.item.time}.`
            : ' Semua tracker hari ini sudah selesai — istirahatlah dengan tenang.'}
        </p>

        {/* Visual day progress bar */}
        <div className="w-full bg-[#1A1512] h-4 rounded-full overflow-hidden p-0.5 border border-[#3A302A]">
          <div 
            className="bg-gradient-to-r from-[#E68A3E] to-[#F2994A] h-full rounded-full transition-all duration-1000"
            style={{ width: `${dayProgress}%` }}
          />
        </div>
      </div>

      {/* Tracker schedule list */}
      <div className="bg-[#261F1B] border border-[#3A302A] rounded-3xl p-6 shadow-xl">
        <h3 className="text-base font-bold text-[#F5EFEA] mb-4 flex items-center gap-2">
          <Clock className="w-4 h-4 text-[#E68A3E]" /> Jadwal & Tracker Hari Ini
        </h3>
        <div className="space-y-3">
          {trackers.map(item => (
            <div
              key={item.id}
              className="flex items-center justify-between p-3.5 bg-[#1A1512] border border-[#3A302A] rounded-2xl"
            >
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-[#E68A3E] font-medium">{item.time}</span>
                <span className={`text-sm ${item.completed ? 'line-through text-[#9E9289]' : 'text-[#F5EFEA]'}`}>
                  {item.title}
                </span>
              </div>
              {item.completed && <CheckCircle className="w-4 h-4 text-emerald-400" />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
