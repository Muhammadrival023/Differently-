import React, { useState } from 'react';
import { X, Sparkles, ArrowRight, ArrowLeft } from 'lucide-react';

interface TutorialModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TutorialModal: React.FC<TutorialModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  if (!isOpen) return null;

  const steps = [
    {
      title: 'Halo! Aku Buddy, Pendampingmu 🐻',
      desc: 'Selamat datang di Differently. Ruang aman yang dirancang khusus ramah neurodivergent & ADHD untuk membantumu fokus tanpa cemas.',
    },
    {
      title: 'Cincin Fokus & Pikiran',
      desc: 'Di layar utama, tuliskan apa pun yang mengganggu kepalamu dengan cepat ke dalam cincin pusat tanpa rasa takut salah.',
    },
    {
      title: 'Timer & Ambient Sound',
      desc: 'Gunakan Pomodoro fleksibel disertai White Noise sintetis (Web Audio API) untuk menemani sesi belajarmu.',
    },
    {
      title: 'Teman AI & Artikel Harian',
      desc: 'Jelajahi artikel berbasis jurnal ilmiah atau curhat di ruang aman tanpa penghakiman kapan pun kamu butuhkan.',
    },
  ];

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-[#261F1B] border border-[#3A302A] rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative text-center">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-[#9E9289] hover:text-[#F5EFEA] p-2"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-16 h-16 rounded-3xl bg-[#E68A3E]/20 border border-[#E68A3E]/40 mx-auto flex items-center justify-center text-3xl mb-6">
          🦊
        </div>

        <h3 className="text-xl font-bold text-[#F5EFEA] mb-3">{steps[step - 1].title}</h3>
        <p className="text-sm text-[#9E9289] leading-relaxed mb-8">{steps[step - 1].desc}</p>

        <div className="flex items-center justify-between pt-4 border-t border-[#3A302A]">
          <button
            onClick={() => setStep(Math.max(1, step - 1))}
            disabled={step === 1}
            className="px-4 py-2 text-xs text-[#9E9289] hover:text-[#F5EFEA] disabled:opacity-30 flex items-center gap-1"
          >
            <ArrowLeft className="w-4 h-4" /> Kembali
          </button>
          
          <span className="text-xs text-[#9E9289] font-mono">{step} / {steps.length}</span>

          {step < steps.length ? (
            <button
              onClick={() => setStep(step + 1)}
              className="px-5 py-2.5 bg-[#E68A3E] text-white text-xs font-semibold rounded-xl flex items-center gap-1 shadow-md hover:bg-[#F2994A]"
            >
              Lanjut <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={onClose}
              className="px-6 py-2.5 bg-gradient-to-r from-[#E68A3E] to-[#C26820] text-white text-xs font-semibold rounded-xl shadow-md hover:from-[#F2994A]"
            >
              Mulai Eksplorasi ✨
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
