import React, { useState } from 'react';
import { ArrowLeft, PhoneCall, Copy, Check, MessageCircle, Award, Sparkles } from 'lucide-react';

interface CoachingViewProps {
  onBack: () => void;
}

export const CoachingView: React.FC<CoachingViewProps> = ({ onBack }) => {
  const [copied, setCopied] = useState(false);
  const phoneNumber = '0831-8164-2708';
  const whatsappUrl = 'https://wa.me/6283181642708?text=Halo%20Coach%20Rival,%20saya%20tertarik%20untuk%20konsultasi%20ADHD%20Coaching.';

  const handleCopy = () => {
    navigator.clipboard.writeText('083181642708');
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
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
        <h1 className="text-xl font-bold text-[#F5EFEA]">Layanan ADHD Coaching</h1>
      </div>

      <div className="bg-[#261F1B] border border-[#3A302A] rounded-3xl p-8 mb-8 shadow-xl text-center">
        <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-[#E68A3E] to-[#C26820] mx-auto flex items-center justify-center text-white font-bold text-3xl shadow-xl mb-6">
          RZ
        </div>
        <h2 className="text-2xl font-bold text-[#F5EFEA] mb-1">Rival Zamzam Elhasbi</h2>
        <span className="text-xs text-[#E68A3E] font-medium block mb-4">Certified ADHD Coach & Focus Strategist</span>
        <p className="text-sm text-[#9E9289] max-w-xl mx-auto leading-relaxed mb-8">
          Pendampingan personal khusus individu neurodivergent dan ADHD untuk membangun strategi manajemen waktu, mengatasi task paralysis, mengatur regulasi emosi, dan merancang sistem harian yang berkelanjutan tanpa burnout.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-5 h-5 fill-current" /> Hubungi via WhatsApp
          </a>

          <button
            onClick={handleCopy}
            className="w-full sm:w-auto px-8 py-4 bg-[#1A1512] hover:bg-[#342C27] border border-[#3A302A] text-[#F5EFEA] text-sm font-semibold rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2"
          >
            {copied ? <Check className="w-5 h-5 text-emerald-400" /> : <Copy className="w-5 h-5" />}
            {copied ? 'Nomor Disalin!' : `Salin Nomor (${phoneNumber})`}
          </button>
        </div>
      </div>
    </div>
  );
};
