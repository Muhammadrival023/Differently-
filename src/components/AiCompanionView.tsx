import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Heart, Sparkles, Send, Trash2, CheckSquare } from 'lucide-react';
import { ChatMessage } from '../types';
import { showToast } from './Toast';

interface AiCompanionViewProps {
  messages: ChatMessage[];
  onAddMessage: (msg: ChatMessage) => void;
  onUpdateMessage: (id: string, text: string) => void;
  onClearMessages: () => void;
  onAddTask: (title: string) => void;
  onOpenHelp: () => void;
  onBack: () => void;
}

export const AiCompanionView: React.FC<AiCompanionViewProps> = ({
  messages,
  onAddMessage,
  onUpdateMessage,
  onClearMessages,
  onAddTask,
  onOpenHelp,
  onBack,
}) => {
  const [activeTab, setActiveTab] = useState<'scientific' | 'curhat'>('scientific');
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatBoxRef = useRef<HTMLDivElement | null>(null);

  // Gulir otomatis ke pesan terbaru — dulu pengguna harus menggulir manual
  // untuk melihat balasan AI.
  useEffect(() => {
    const el = chatBoxRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, isLoading]);

  const moodChips = [
    'Otak lagi berisik & kacau',
    'Overwhelmed banget sama tugas',
    'Cuma butuh didengerin dulu',
    'Lagi ngerasa gagal / bersalah',
    'Kena Rejection Sensitivity (RSD)',
  ];

  const scientificStarters = [
    'Kenapa susah mulai tugas padahal penting?',
    'Apa bedanya hyperfocus dan fokus biasa?',
    'Bagaimana cara kerja dopamin pada otak ADHD?',
  ];

  const handleSend = async (textToSend?: string) => {
    const text = textToSend || inputMessage;
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: `msg-user-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      sender: 'user',
      text: text.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      mode: activeTab,
    };
    onAddMessage(userMsg);
    if (!textToSend) setInputMessage('');
    setIsLoading(true);

    const aiMsgId = `msg-ai-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
    const initialAiMsg: ChatMessage = {
      id: aiMsgId,
      sender: 'ai',
      text: '',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      mode: activeTab,
    };
    onAddMessage(initialAiMsg);

    try {
      const res = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: text, mode: activeTab }),
      });

      if (!res.body) throw new Error('No response body');

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let accumulatedText = '';
      let buffer = '';

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          const trimmed = line.trim();
          if (trimmed.startsWith('data: ')) {
            const dataStr = trimmed.replace('data: ', '').trim();
            if (dataStr === '[DONE]') continue;
            try {
              const parsed = JSON.parse(dataStr);
              if (parsed.text) {
                accumulatedText += parsed.text;
                onUpdateMessage(aiMsgId, accumulatedText);
              }
              if (parsed.error) {
                accumulatedText += `\n[Error: ${parsed.error}]`;
                onUpdateMessage(aiMsgId, accumulatedText);
              }
            } catch (e) {}
          }
        }
      }

      if (!accumulatedText.trim()) {
        onUpdateMessage(aiMsgId, 'Maaf, terjadi gangguan sesaat. Mari coba lagi ya.');
      }
    } catch (err) {
      console.error(err);
      onUpdateMessage(aiMsgId, 'Maaf, koneksi ke Gemini API mengalami kendala. Coba beberapa saat lagi ya.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleBreakdownToTask = async (curhatText: string) => {
    try {
      const res = await fetch('/api/gemini/breakdown', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ noteText: curhatText }),
      });
      const data = await res.json();
      if (data.tasks && data.tasks.length > 0) {
        // Dulu: hanya tugas PERTAMA yang ditambahkan, sisanya hilang diam-diam.
        data.tasks.forEach((t: string) => onAddTask(t));
        showToast(`Berhasil menambahkan ${data.tasks.length} tugas mikro ke To-Do utama!`);
      } else if (data.error) {
        showToast(data.error);
      }
    } catch (err) {
      console.error(err);
      showToast('Gagal memecah langkah. Coba lagi ya.');
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 flex flex-col min-h-screen">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-[#9E9289] hover:text-[#F5EFEA] bg-[#261F1B] hover:bg-[#342C27] px-4 py-2 rounded-xl transition-colors border border-[#3A302A]"
        >
          <ArrowLeft className="w-4 h-4" /> Kembali
        </button>

        {/* Tab switcher */}
        <div className="flex items-center gap-2 bg-[#261F1B] p-1.5 rounded-2xl border border-[#3A302A]">
          <button
            onClick={() => setActiveTab('scientific')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'scientific' ? 'bg-[#E68A3E] text-white shadow-md' : 'text-[#9E9289] hover:text-[#F5EFEA]'
            }`}
          >
            Tanya Ilmiah
          </button>
          <button
            onClick={() => setActiveTab('curhat')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'curhat' ? 'bg-[#E68A3E] text-white shadow-md' : 'text-[#9E9289] hover:text-[#F5EFEA]'
            }`}
          >
            Mode Curhat (Safe Space)
          </button>
        </div>

        {activeTab === 'curhat' && (
          <button
            onClick={onClearMessages}
            className="text-xs text-[#9E9289] hover:text-red-400 p-2"
            title="Hapus Sesi Curhat"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Description banner — batas ditulis jelas di dalam fitur:
          pendengar, bukan terapis; rujukan ilmiah bisa keliru. */}
      <div className={`p-4 rounded-2xl border mb-6 text-xs ${
        activeTab === 'scientific' 
          ? 'bg-[#261F1B] border-[#3A302A] text-[#9E9289]' 
          : 'bg-[#221B17] border-[#E68A3E]/30 text-[#F5EFEA]/80'
      }`}>
        {activeTab === 'scientific' ? (
          <span>🧠 <strong>Tanya Ilmiah:</strong> Edukator neurosains dan psikologi ADHD yang didukung rujukan jurnal kredibel. <strong className="text-[#F5EFEA]">Rujukan dari AI bisa keliru — periksa sebelum dipakai sebagai kutipan.</strong></span>
        ) : (
          <span>🤗 <strong>Mode Curhat:</strong> Ruang aman penuh empati tanpa penghakiman. Validasi dulu, bernapaslah perlahan. <strong className="text-[#F5EFEA]">Aku teman yang mendengarkan, bukan terapis.</strong> Bila yang kamu rasakan terasa berat atau butuh bantuan profesional,{' '}
            <button onClick={onOpenHelp} className="text-[#E68A3E] font-semibold hover:underline">
              lihat Pusat Bantuan
            </button>
            .
          </span>
        )}
      </div>

      {/* Mood Chips for Curhat mode */}
      {activeTab === 'curhat' && (
        <div className="flex flex-wrap gap-2 mb-6">
          {moodChips.map((chip, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(chip)}
              className="px-3.5 py-1.5 bg-[#261F1B] hover:bg-[#342C27] border border-[#3A302A] rounded-full text-xs text-[#F5EFEA] transition-colors"
            >
              {chip}
            </button>
          ))}
        </div>
      )}

      {/* Scientific prompt starters */}
      {activeTab === 'scientific' && messages.filter(m => m.mode === 'scientific').length === 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
          {scientificStarters.map((starter, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(starter)}
              className="p-3.5 bg-[#261F1B] hover:bg-[#342C27] border border-[#3A302A] rounded-2xl text-xs text-[#F5EFEA] text-left transition-colors"
            >
              "{starter}"
            </button>
          ))}
        </div>
      )}

      {/* Chat Messages */}
      <div ref={chatBoxRef} className="flex-1 bg-[#261F1B] border border-[#3A302A] rounded-3xl p-6 mb-6 shadow-xl overflow-y-auto max-h-[50vh] space-y-4 custom-scrollbar">
        {messages.filter(m => m.mode === activeTab).length === 0 ? (
          <div className="text-center py-16 text-sm text-[#9E9289]">
            {activeTab === 'scientific' ? 'Tanyakan apa saja seputar neurosains dan psikologi ADHD.' : 'Tuliskan uneg-uneg atau perasaanmu saat ini. Aku mendengarkan.'}
          </div>
        ) : (
          messages.filter(m => m.mode === activeTab).map(msg => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div className={`max-w-xl p-4 rounded-2xl text-sm leading-relaxed shadow-md ${
                msg.sender === 'user'
                  ? 'bg-[#E68A3E] text-white font-medium'
                  : 'bg-[#1A1512] text-[#F5EFEA] border border-[#3A302A]'
              }`}>
                {msg.text}
              </div>
              <span className="text-[10px] text-[#9E9289] mt-1 px-1">{msg.timestamp}</span>

              {msg.sender === 'ai' && activeTab === 'curhat' && (
                <button
                  onClick={() => handleBreakdownToTask(msg.text)}
                  className="mt-2 text-xs text-[#E68A3E] hover:underline flex items-center gap-1 font-medium"
                >
                  <CheckSquare className="w-3.5 h-3.5" /> Bantu pecah jadi 1 langkah kecil ke To-Do
                </button>
              )}
            </div>
          ))
        )}
        {isLoading && (
          <div className="flex items-center gap-2 text-xs text-[#9E9289] animate-pulse">
            <Sparkles className="w-4 h-4 text-[#E68A3E]" /> Teman AI sedang menulis dengan penuh perhatian...
          </div>
        )}
      </div>

      {/* Input Form */}
      <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="flex gap-3">
        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          placeholder={activeTab === 'scientific' ? 'Tanyakan pertanyaan ilmiah seputar ADHD...' : 'Ceritakan apa yang sedang kamu rasakan...'}
          className="flex-1 bg-[#261F1B] border border-[#3A302A] rounded-2xl px-5 py-4 text-sm text-[#F5EFEA] placeholder-[#9E9289] focus:outline-hidden focus:border-[#E68A3E]"
        />
        <button
          type="submit"
          disabled={isLoading || !inputMessage.trim()}
          className="px-6 py-4 bg-gradient-to-r from-[#E68A3E] to-[#C26820] hover:from-[#F2994A] text-white rounded-2xl shadow-lg transition-all disabled:opacity-50 flex items-center justify-center"
        >
          <Send className="w-5 h-5" />
        </button>
      </form>
    </div>
  );
};
