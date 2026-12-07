import React from 'react';
import { X, Award, Lock } from 'lucide-react';
import { Sticker } from '../types';

interface StickerBookModalProps {
  isOpen: boolean;
  onClose: () => void;
  stickers: Sticker[];
}

export const StickerBookModal: React.FC<StickerBookModalProps> = ({ isOpen, onClose, stickers }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-[#261F1B] border border-[#3A302A] rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[85vh] flex flex-col">
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#3A302A]">
          <div>
            <h3 className="text-xl font-bold text-[#F5EFEA] flex items-center gap-2">
              <Award className="w-5 h-5 text-[#E68A3E]" /> Buku Stiker Koleksi
            </h3>
            <p className="text-xs text-[#9E9289]">Kumpulkan stiker eksklusif dengan menyelesaikan tugas & sesi fokus!</p>
          </div>
          <button onClick={onClose} className="text-[#9E9289] hover:text-[#F5EFEA] p-2">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto grid grid-cols-2 sm:grid-cols-4 gap-4 custom-scrollbar pr-1">
          {stickers.map(sticker => (
            <div
              key={sticker.id}
              className={`p-4 rounded-2xl border flex flex-col items-center text-center transition-all ${
                sticker.unlocked 
                  ? 'bg-[#1A1512] border-[#E68A3E]/40 shadow-lg' 
                  : 'bg-[#1A1512]/40 border-[#2A231F] opacity-60'
              }`}
            >
              <div className="w-14 h-14 rounded-2xl bg-[#261F1B] border border-[#3A302A] flex items-center justify-center text-3xl mb-3 shadow-inner relative">
                {sticker.unlocked ? sticker.icon : <Lock className="w-5 h-5 text-[#9E9289]" />}
              </div>
              <h4 className="text-sm font-semibold text-[#F5EFEA] mb-1">{sticker.name}</h4>
              <span className="text-[10px] text-[#E68A3E] font-medium mb-2">{sticker.category}</span>
              <p className="text-[11px] text-[#9E9289] leading-tight">{sticker.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
