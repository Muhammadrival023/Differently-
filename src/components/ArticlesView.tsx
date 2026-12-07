import React, { useState, useEffect } from 'react';
import { ArrowLeft, Sparkles, Volume2, Bookmark, CheckSquare, BookOpen } from 'lucide-react';
import { Article } from '../types';
import { showToast } from './Toast';

interface ArticlesViewProps {
  articles: Article[];
  onAddArticle: (article: Article) => void;
  onAddTask: (title: string) => void;
  onToggleBookmark: (id: string) => void;
  onBack: () => void;
  onOpenCoaching: () => void;
}

// Glosarium ADHD — definisi singkat dan netral, tanpa diagnosis dan tanpa
// saran medis. Ditautkan dari artikel dan Explore.
const GLOSSARY: Array<{ term: string; def: string }> = [
  { term: 'Time blindness', def: 'Sulit merasakan berlalunya waktu — 5 menit bisa terasa seperti 1 jam, atau sebaliknya.' },
  { term: 'Memori kerja', def: 'Papan tulis sementara di kepala untuk menyimpan dan mengolah informasi selagi bekerja.' },
  { term: 'Hiperfokus', def: 'Tenggelam sangat dalam pada satu hal yang menarik, sampai lupa waktu dan sekitar.' },
  { term: 'Fungsi eksekutif', def: 'Kumpulan kemampuan otak untuk merencanakan, mengingat, menahan impuls, dan mengatur emosi.' },
  { term: 'Task paralysis', def: 'Keadaan membeku saat tugas terasa terlalu besar untuk dimulai.' },
  { term: 'RSD (Rejection Sensitive Dysphoria)', def: 'Perasaan sakit yang intens saat merasa dikritik, ditolak, atau gagal memenuhi harapan.' },
  { term: 'Body doubling', def: 'Mengerjakan tugas sambil ditemani orang lain (atau suara latar) agar fokus terjaga.' },
  { term: 'Dopamine menu', def: 'Daftar aktivitas penyegar energi yang dipilih sadar, dari yang singkat sampai yang lebih lama.' },
  { term: 'Prokrastinasi', def: 'Menunda tugas walau tahu ada tenggat — sering karena tugas terasa terlalu besar atau membingungkan.' },
  { term: 'Regulasi emosi', def: 'Kemampuan mengenali, menamai, dan menenangkan perasaan sebelum perasaan itu mengambil alih.' },
];

export const ArticlesView: React.FC<ArticlesViewProps> = ({
  articles,
  onAddArticle,
  onAddTask,
  onToggleBookmark,
  onBack,
  onOpenCoaching,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  // Dulu: articles[0] langsung — bila daftar artikel kosong (mis. data
  // localStorage terhapus), currentArticle undefined dan halaman crash.
  const [currentArticle, setCurrentArticle] = useState<Article | null>(articles[0] ?? null);
  const [isBionic, setIsBionic] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [expandedTerm, setExpandedTerm] = useState<string | null>(null);

  // Hentikan Text-to-Speech saat pengguna meninggalkan halaman artikel.
  // Dulu: suara terus membacakan setelah pindah tab.
  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    };
  }, []);

  const categories = ['Semua', 'Fungsi Eksekutif', 'Regulasi Emosi', 'Manajemen Waktu', 'Neurosains', 'Strategi Harian'];

  const filteredArticles = selectedCategory === 'Semua' 
    ? articles 
    : articles.filter(a => a.category === selectedCategory);

  const handleGenerateArticle = async () => {
    setIsGenerating(true);
    try {
      const res = await fetch('/api/gemini/article', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({}),
      });
      const data = await res.json();
      if (data && data.title) {
        const newArt: Article = {
          id: `art-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          title: data.title,
          category: data.category || 'Strategi Harian',
          readTime: data.readTime || '3 min read',
          tldr: data.tldr || ['Poin 1', 'Poin 2', 'Poin 3'],
          content: data.content || '',
          journalReference: data.journalReference || 'Bacaan lanjutan umum seputar ADHD.',
          bookmarked: false,
        };
        onAddArticle(newArt);
        setCurrentArticle(newArt);
        showToast('Artikel harian baru berhasil dibuat oleh AI!');
      } else if (data.error) {
        showToast(data.error);
      }
    } catch (err) {
      console.error(err);
      showToast('Gagal membuat artikel baru. Coba lagi ya.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSpeak = () => {
    if (!currentArticle) return;
    if ('speechSynthesis' in window) {
      if (isPlayingAudio) {
        window.speechSynthesis.cancel();
        setIsPlayingAudio(false);
      } else {
        const textToSpeech = `${currentArticle.title}. Inti cepat: ${currentArticle.tldr.join('. ')}. ${currentArticle.content}`;
        const utterance = new SpeechSynthesisUtterance(textToSpeech);
        utterance.lang = 'id-ID';
        utterance.onend = () => setIsPlayingAudio(false);
        window.speechSynthesis.speak(utterance);
        setIsPlayingAudio(true);
      }
    } else {
      showToast('Browser Anda tidak mendukung fitur Text-to-Speech.');
    }
  };

  // Helper for Bionic Reading (bolding first half of words)
  const renderBionicText = (text: string) => {
    if (!isBionic) return text;
    return text.split(' ').map((word, i) => {
      const mid = Math.ceil(word.length / 2);
      const boldPart = word.slice(0, mid);
      const normalPart = word.slice(mid);
      return (
        <span key={i}>
          <strong className="text-[#F5EFEA] font-extrabold">{boldPart}</strong>
          <span className="text-[#9E9289]">{normalPart}</span>{' '}
        </span>
      );
    });
  };

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-8 flex flex-col min-h-screen">
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-[#9E9289] hover:text-[#F5EFEA] bg-[#261F1B] hover:bg-[#342C27] px-4 py-2 rounded-xl transition-colors border border-[#3A302A]"
        >
          <ArrowLeft className="w-4 h-4" /> Kembali
        </button>
        <button
          onClick={handleGenerateArticle}
          disabled={isGenerating}
          className="px-5 py-2.5 bg-gradient-to-r from-[#E68A3E] to-[#C26820] hover:from-[#F2994A] text-white text-xs font-semibold rounded-2xl shadow-md transition-all flex items-center gap-2 disabled:opacity-50"
        >
          <Sparkles className="w-4 h-4" />
          {isGenerating ? 'Membuat Artikel...' : '+ Generate Artikel Harian (AI)'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Article Reading Pane */}
        {currentArticle ? (
        <div className="lg:col-span-2 bg-[#261F1B] border border-[#3A302A] rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs px-3 py-1 rounded-full bg-[#E68A3E]/20 text-[#E68A3E] font-medium">
                {currentArticle.category}
              </span>
              <span className="text-xs text-[#9E9289]">{currentArticle.readTime}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-[#F5EFEA] mb-6 leading-tight">
              {currentArticle.title}
            </h1>

            {/* ADHD Friendly TL;DR Box */}
            <div className="bg-[#1A1512] border border-[#3A302A] rounded-2xl p-5 mb-6">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#E68A3E] mb-3 flex items-center gap-2">
                <BookOpen className="w-4 h-4" /> Inti Cepat (TL;DR)
              </h4>
              <ul className="space-y-2 text-sm text-[#F5EFEA]">
                {currentArticle.tldr.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#E68A3E] font-bold">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Article Content */}
            <div className="text-sm text-[#9E9289] leading-relaxed mb-8 whitespace-pre-line">
              {renderBionicText(currentArticle.content)}
            </div>

            {/* Journal Reference Box — label jujur: ini bacaan lanjutan umum,
                bukan kutipan artikel jurnal spesifik (judul-judul paper yang
                dulu tercantum di sini tidak terverifikasi). */}
            <div className="p-4 bg-[#1A1512]/60 border border-[#3A302A] rounded-2xl text-xs text-[#9E9289] mb-6">
              <strong className="text-[#F5EFEA] block mb-1">Bacaan lanjutan:</strong>
              {currentArticle.journalReference}
            </div>
          </div>

          {/* Reading Actions Toolbar */}
          <div className="pt-4 border-t border-[#3A302A] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsBionic(!isBionic)}
                className={`px-3.5 py-2 rounded-xl text-xs font-medium border transition-colors ${
                  isBionic ? 'bg-[#E68A3E] border-[#E68A3E] text-white' : 'bg-[#1A1512] border-[#3A302A] text-[#9E9289]'
                }`}
              >
                Bionic Reading: {isBionic ? 'Aktif' : 'Mati'}
              </button>

              <button
                onClick={handleSpeak}
                className="px-3.5 py-2 bg-[#1A1512] hover:bg-[#342C27] border border-[#3A302A] rounded-xl text-xs font-medium text-[#F5EFEA] flex items-center gap-2 transition-colors"
              >
                <Volume2 className="w-4 h-4 text-[#E68A3E]" /> {isPlayingAudio ? 'Berhenti Audio' : 'Dengarkan Artikel'}
              </button>

              {/* Dulu: field bookmarked ada tapi tidak ada tombol apa pun. */}
              <button
                onClick={() => onToggleBookmark(currentArticle.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-medium border flex items-center gap-2 transition-colors ${
                  currentArticle.bookmarked
                    ? 'bg-[#E68A3E] border-[#E68A3E] text-white'
                    : 'bg-[#1A1512] border-[#3A302A] text-[#9E9289] hover:text-[#F5EFEA]'
                }`}
              >
                <Bookmark className="w-4 h-4" /> {currentArticle.bookmarked ? 'Disimpan' : 'Simpan'}
              </button>
            </div>

            <button
              onClick={() => {
                onAddTask(`Pelajari artikel: ${currentArticle.title}`);
                showToast('Berhasil dijadikan tugas ke daftar To-Do!');
              }}
              className="px-4 py-2 bg-gradient-to-r from-[#E68A3E]/20 to-[#C26820]/20 hover:from-[#E68A3E]/30 text-[#E68A3E] border border-[#E68A3E]/40 rounded-xl text-xs font-semibold flex items-center gap-2"
            >
              <CheckSquare className="w-4 h-4" /> Jadikan Tugas
            </button>
          </div>
        </div>
        ) : (
          <div className="lg:col-span-2 bg-[#261F1B] border border-[#3A302A] rounded-3xl p-8 shadow-xl text-center text-sm text-[#9E9289]">
            Belum ada artikel. Buat artikel harian baru dengan tombol AI di atas.
          </div>
        )}

        {/* Sidebar: Archive & Filter */}
        <div className="space-y-6">
          <div className="bg-[#261F1B] border border-[#3A302A] rounded-3xl p-6 shadow-xl">
            <h3 className="text-sm font-bold text-[#F5EFEA] mb-4">Kategori Artikel</h3>
            <div className="space-y-1.5">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`w-full text-left px-3.5 py-2 rounded-xl text-xs font-medium transition-colors ${
                    selectedCategory === cat ? 'bg-[#E68A3E] text-white' : 'text-[#9E9289] hover:text-[#F5EFEA] hover:bg-[#1A1512]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-[#261F1B] border border-[#3A302A] rounded-3xl p-6 shadow-xl">
            <h3 className="text-sm font-bold text-[#F5EFEA] mb-4">Daftar Artikel</h3>
            <div className="space-y-3 max-h-96 overflow-y-auto custom-scrollbar pr-1">
              {filteredArticles.map(art => (
                <div
                  key={art.id}
                  onClick={() => setCurrentArticle(art)}
                  className={`p-3.5 rounded-2xl border cursor-pointer transition-all ${
                    currentArticle?.id === art.id 
                      ? 'bg-[#1A1512] border-[#E68A3E] shadow-md' 
                      : 'bg-[#1A1512]/50 border-[#3A302A] hover:border-[#E68A3E]/40'
                  }`}
                >
                  <span className="text-[10px] text-[#E68A3E] font-medium block mb-1">{art.category}</span>
                  <h4 className="text-xs font-bold text-[#F5EFEA] line-clamp-2">{art.title}</h4>
                </div>
              ))}
            </div>
          </div>

          {/* Recommended IG & YouTube Creators */}
          <div className="bg-[#261F1B] border border-[#3A302A] rounded-3xl p-6 shadow-xl">
            <h3 className="text-sm font-bold text-[#F5EFEA] mb-3 flex items-center gap-2">
              <span className="text-base">📺</span> Rekomendasi Kreator ADHD (IG & YouTube)
            </h3>            <p className="text-xs text-[#9E9289] mb-4">
              Sumber konten, edukasi visual, dan tips praktis terbaik seputar ADHD:
            </p>
            <div className="space-y-3 text-xs">
              <div className="p-3 bg-[#1A1512] rounded-2xl border border-[#3A302A]">
                <strong className="text-[#F5EFEA] block mb-0.5">How to ADHD (YouTube)</strong>
                <span className="text-[#9E9289]">Channel YouTube internasional terbaik oleh Jessica McCabe untuk strategi praktis otak ADHD.</span>
              </div>
              <div className="p-3 bg-[#1A1512] rounded-2xl border border-[#3A302A]">
                <strong className="text-[#F5EFEA] block mb-0.5">dr. Andreas Kurniawan, Sp.KJ (@dr.andreas.k)</strong>
                <span className="text-[#9E9289]">Psikiater klinis yang aktif mengedukasi psikiatri & kesehatan mental berbasis sains di Instagram.</span>
              </div>
              <div className="p-3 bg-[#1A1512] rounded-2xl border border-[#3A302A]">
                <strong className="text-[#F5EFEA] block mb-0.5">Satu Persen (@satupersen_indonesia)</strong>
                <span className="text-[#9E9289]">Platform edukasi psikologi & kehidupan untuk memahami manajemen diri, fokus, dan emosi.</span>
              </div>
            </div>
          </div>

          {/* Glosarium ADHD — istilah yang sering muncul, dijelaskan singkat. */}
          <div className="bg-[#261F1B] border border-[#3A302A] rounded-3xl p-6 shadow-xl">
            <h3 className="text-sm font-bold text-[#F5EFEA] mb-1 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#E68A3E]" /> Glosarium ADHD
            </h3>
            <p className="text-[11px] text-[#9E9289] mb-3">Istilah yang sering muncul di artikel — ketuk untuk melihat artinya.</p>
            <div className="space-y-1.5">
              {GLOSSARY.map((g) => (
                <div key={g.term} className="bg-[#1A1512] border border-[#3A302A] rounded-xl overflow-hidden">
                  <button
                    onClick={() => setExpandedTerm(expandedTerm === g.term ? null : g.term)}
                    className="w-full flex items-center justify-between px-3.5 py-2.5 text-left"
                  >
                    <span className="text-xs font-semibold text-[#F5EFEA]">{g.term}</span>
                    <span className="text-xs text-[#E68A3E]">{expandedTerm === g.term ? '▲' : '▼'}</span>
                  </button>
                  {expandedTerm === g.term && (
                    <p className="px-3.5 pb-3 text-xs text-[#9E9289] leading-relaxed">{g.def}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Coaching CTA Card */}
          <div className="bg-gradient-to-br from-[#261F1B] to-[#221B17] border border-[#E68A3E]/30 rounded-3xl p-6 shadow-xl text-center">
            <span className="text-2xl mb-2 block">🤝</span>
            <h4 className="text-sm font-bold text-[#F5EFEA] mb-1">Butuh Pendampingan Personal?</h4>
            <p className="text-xs text-[#9E9289] mb-4">Konsultasikan strategi manajemen fokus ADHD langsung dengan Coach Rival.</p>
            <button
              onClick={onOpenCoaching}
              className="w-full py-2.5 bg-[#E68A3E] hover:bg-[#F2994A] text-white text-xs font-semibold rounded-xl shadow-md transition-all"
            >
              Hubungi Coach ADHD
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
