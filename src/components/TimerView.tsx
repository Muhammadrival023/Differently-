import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX, Sparkles, Music, ArrowLeft } from 'lucide-react';
import { soundSynth } from '../utils/audio';
import { showToast } from './Toast';

interface TimerViewProps {
  onBack: () => void;
  onCompleteSession: () => void;
}

export const TimerView: React.FC<TimerViewProps> = ({ onBack, onCompleteSession }) => {
  const [mode, setMode] = useState<'focus' | 'break'>('focus');
  const [duration, setDuration] = useState<number>(25 * 60); // in seconds
  const [timeLeft, setTimeLeft] = useState<number>(25 * 60);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(0.5);
  const [activeAmbient, setActiveAmbient] = useState<string | null>(null);
  const [ritualOpen, setRitualOpen] = useState<boolean>(false);

  const ritualSteps = [
    { time: '0–30 dtk', text: 'Berhenti sejenak. Tarik napas pelan — tugas lama sudah selesai bagiannya untuk sekarang.' },
    { time: '30–60 dtk', text: 'Tulis di mana kamu berhenti (satu baris saja) supaya besok tidak perlu mengingat-ingat.' },
    { time: '60–90 dtk', text: 'Pilih SATU langkah kecil dari tugas berikutnya — yang paling mudah dimulai.' },
    { time: '90–120 dtk', text: 'Nyalakan timer di atas dan mulai langkah kecil itu. Tidak perlu sempurna, cukup mulai.' },
  ];

  const focusPresets = [3, 5, 10, 15, 25, 45, 60];
  const breakPresets = [3, 5, 10, 15];

  const ambientSounds = [
    { id: 'brown', name: 'Brown Noise', icon: '🤎' },
    { id: 'rain', name: 'Hujan Lembut', icon: '🌧️' },
    { id: 'nature', name: 'Alam Tenang', icon: '🌲' },
    { id: 'cafe', name: 'Kafe Lo-Fi', icon: '☕' },
    { id: 'sungai', name: 'Aliran Sungai', icon: '🌊' },
    { id: 'chill', name: 'Deep Chill', icon: '🎧' },
  ];

  // Suara latar harus berhenti saat pengguna meninggalkan halaman timer.
  // Dulu: tidak ada cleanup — ambient terus berbunyi di tab lain.
  useEffect(() => {
    return () => { soundSynth.stop(); };
  }, []);

  useEffect(() => {
    let timer: any = null;
    if (isRunning && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      setIsRunning(false);
      onCompleteSession();
      showToast('Sesi fokus selesai! Waktunya beristirahat sejenak 🌟');
    }
    return () => clearInterval(timer);
  }, [isRunning, timeLeft, onCompleteSession]);

  const handlePresetSelect = (mins: number) => {
    const secs = mins * 60;
    setDuration(secs);
    setTimeLeft(secs);
    setIsRunning(false);
  };

  const toggleAmbient = (soundId: string) => {
    if (activeAmbient === soundId) {
      soundSynth.stop();
      setActiveAmbient(null);
    } else {
      soundSynth.playSound(soundId, volume);
      setActiveAmbient(soundId);
    }
  };

  const handleVolumeChange = (newVol: number) => {
    setVolume(newVol);
    soundSynth.setVolume(newVol);
  };

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${String(mins).padStart(2, '0')}:${String(remainingSecs).padStart(2, '0')}`;
  };

  const progressPercent = ((duration - timeLeft) / duration) * 100;

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 flex flex-col min-h-screen">
      {/* Top bar */}
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-[#9E9289] hover:text-[#F5EFEA] bg-[#261F1B] hover:bg-[#342C27] px-4 py-2 rounded-xl transition-colors border border-[#3A302A]"
        >
          <ArrowLeft className="w-4 h-4" /> Kembali
        </button>
        <div className="flex items-center gap-2 bg-[#261F1B] p-1.5 rounded-xl border border-[#3A302A]">
          <button
            onClick={() => { setMode('focus'); handlePresetSelect(25); }}
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              mode === 'focus' ? 'bg-[#E68A3E] text-white shadow-md' : 'text-[#9E9289] hover:text-[#F5EFEA]'
            }`}
          >
            Fokus
          </button>
          <button
            onClick={() => { setMode('break'); handlePresetSelect(5); }}
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              mode === 'break' ? 'bg-[#E68A3E] text-white shadow-md' : 'text-[#9E9289] hover:text-[#F5EFEA]'
            }`}
          >
            Istirahat
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center flex-1">
        {/* Left/Main Timer display */}
        <div className="lg:col-span-2 flex flex-col items-center justify-center bg-[#261F1B] border border-[#3A302A] rounded-3xl p-8 shadow-xl text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#1A1512]">
            <div 
              className="bg-gradient-to-r from-[#E68A3E] to-[#F2994A] h-full transition-all duration-1000"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <span className="text-xs uppercase tracking-widest text-[#9E9289] font-medium mb-4">
            {mode === 'focus' ? 'Sesi Fokus Mendalam' : 'Waktu Pemulihan'}
          </span>

          {/* Large countdown */}
          <div className="text-7xl sm:text-8xl font-bold tracking-tight text-[#F5EFEA] my-6 font-mono">
            {formatTime(timeLeft)}
          </div>

          {/* Presets */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
            {(mode === 'focus' ? focusPresets : breakPresets).map(mins => (
              <button
                key={mins}
                onClick={() => handlePresetSelect(mins)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-colors border ${
                  duration === mins * 60 
                    ? 'bg-[#E68A3E]/20 border-[#E68A3E] text-[#F5EFEA]' 
                    : 'bg-[#1A1512] border-[#3A302A] text-[#9E9289] hover:text-[#F5EFEA]'
                }`}
              >
                {mins}m
              </button>
            ))}
          </div>

          {/* Controls */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsRunning(!isRunning)}
              className="px-8 py-4 bg-gradient-to-r from-[#E68A3E] to-[#C26820] hover:from-[#F2994A] hover:to-[#E68A3E] text-white text-base font-semibold rounded-2xl shadow-lg transition-all flex items-center gap-2"
            >
              {isRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-current" />}
              {isRunning ? 'Jeda' : 'Mulai Fokus'}
            </button>
            <button
              onClick={() => { setIsRunning(false); setTimeLeft(duration); }}
              className="p-4 bg-[#1A1512] hover:bg-[#342C27] text-[#9E9289] hover:text-[#F5EFEA] rounded-2xl border border-[#3A302A] transition-colors"
              title="Reset Timer"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Right column: White Noise / Ambient Mixer */}
        <div className="bg-[#261F1B] border border-[#3A302A] rounded-3xl p-6 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[#F5EFEA] font-semibold text-base flex items-center gap-2">
                <Music className="w-4 h-4 text-[#E68A3E]" /> Ambient Sound Mixer
              </h3>
              {activeAmbient && (
                <button
                  onClick={() => { soundSynth.stop(); setActiveAmbient(null); }}
                  className="text-xs text-red-400 hover:underline"
                >
                  Matikan Semua
                </button>
              )}
            </div>
            <p className="text-xs text-[#9E9289] mb-4">
              Ketuk gelembung di bawah untuk menyalakan suara latar yang menenangkan (Web Audio API).
            </p>

            {/* Ambient buttons */}
            <div className="grid grid-cols-2 gap-2.5 mb-6">
              {ambientSounds.map(sound => {
                const isActive = activeAmbient === sound.id;
                return (
                  <button
                    key={sound.id}
                    onClick={() => toggleAmbient(sound.id)}
                    className={`p-3 rounded-2xl border text-xs font-medium flex items-center gap-2.5 transition-all ${
                      isActive 
                        ? 'bg-[#E68A3E]/20 border-[#E68A3E] text-[#F5EFEA] shadow-md scale-[1.02]' 
                        : 'bg-[#1A1512] border-[#3A302A] text-[#9E9289] hover:text-[#F5EFEA]'
                    }`}
                  >
                    <span className="text-lg">{sound.icon}</span>
                    <span className="truncate">{sound.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Volume control */}
          <div className="pt-4 border-t border-[#3A302A]">
            <div className="flex items-center justify-between text-xs text-[#9E9289] mb-2">
              <span className="flex items-center gap-1.5">
                {volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />} Volume Suara
              </span>
              <span>{Math.round(volume * 100)}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
              className="w-full accent-[#E68A3E] bg-[#1A1512] h-2 rounded-lg cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Ritual Transisi 2 Menit — pindah tugas terasa berat? Lewati ritual
          singkat ini sebelum memulai sesi berikutnya. */}
      <div className="bg-[#261F1B] border border-[#3A302A] rounded-3xl p-6 shadow-xl mt-8">
        <button
          onClick={() => setRitualOpen(!ritualOpen)}
          className="w-full flex items-center justify-between text-left"
        >
          <span className="text-sm font-bold text-[#F5EFEA] flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#E68A3E]" /> Ritual Transisi 2 Menit — pindah tugas tanpa tersangkut
          </span>
          <span className="text-xs text-[#E68A3E] font-medium">{ritualOpen ? 'Tutup ▲' : 'Buka ▼'}</span>
        </button>
        {ritualOpen && (
          <div className="mt-5 space-y-3">
            {ritualSteps.map((s, i) => (
              <div key={i} className="flex items-start gap-3 bg-[#1A1512] border border-[#3A302A] rounded-2xl p-4">
                <span className="text-xs font-mono text-[#E68A3E] font-bold shrink-0 pt-0.5 w-20">{s.time}</span>
                <p className="text-sm text-[#F5EFEA] leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
