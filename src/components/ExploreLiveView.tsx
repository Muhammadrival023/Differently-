import React, { useState, useEffect } from 'react';
import { ArrowLeft, Search, Sparkles, CheckCircle, Flame, History, RefreshCw, X, BookOpen } from 'lucide-react';
import { showToast } from './Toast';

interface ExploreLiveViewProps {
  onBack: () => void;
  onAddTask: (title: string) => void;
}

interface ArticleItem {
  id: string;
  title: string;
  snippet: string;
  source: string;
  category: string;
  tag: string;
  fullContent?: string;
  tldr?: string[];
  readTime?: string;
  live?: boolean;
}

function loadStringList(key: string, fallback: string[]): string[] {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : null;
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

// Arsip lokal: ringkasan edukasi bertopik, DITULIS sebagai ringkasan —
// BUKAN artikel jurnal. Perbaikan kejujuran (Des 2026):
// - Dulu sumbernya nama jurnal/publikasi yang dikarang ("Jurnal Neurosains
//   Nusantara", "Psikologi Indonesia Today", "CHADD Indonesia", "Psikatri
//   Klinis Jurnal") seolah-olah artikel ini berasal dari sana.
// - Dulu klaim "500+ kata" padahal isi template ~250 kata.
// - Dulu ID acak (Math.random) sehingga tanda "Selesai" hilang tiap reload.
// Sekarang: sumber jujur, ID deterministik, tanpa klaim jumlah kata.
const LOCAL_TAGS = ['adhd', 'fokus', 'rsd', 'time blindness', 'prokrastinasi', 'dopamine menu'];
const LOCAL_TOPICS = ['Strategi Fokus & Dopamin', 'Mengatasi Prokrastinasi', 'Time Blindness & Otak', 'Regulasi RSD', 'Task Paralysis', 'Burnout Kerja', 'Rutinitas Fleksibel'];
const LOCAL_CATEGORIES = ['Dasar ADHD', 'Manajemen Waktu', 'Regulasi Emosi', 'Fungsi Eksekutif', 'Strategi Harian', 'Neurosains', 'Hubungan Sosial'];

function buildLocalDb(): ArticleItem[] {
  const all: ArticleItem[] = [];
  LOCAL_TAGS.forEach((tag) => {
    for (let i = 0; i < 100; i++) {
      const topic = LOCAL_TOPICS[i % LOCAL_TOPICS.length];
      all.push({
        id: `art-${tag}-${i + 1}`,
        title: `Panduan ${tag.toUpperCase()} (${i + 1}): ${topic}`,
        snippet: `Ringkasan edukasi seputar ${tag} dan kaitannya dengan fungsi eksekutif otak neurodivergent.`,
        source: 'Ringkasan edukasi Differently',
        category: LOCAL_CATEGORIES[i % LOCAL_CATEGORIES.length],
        tag,
        readTime: '3 min read',
        tldr: [
          'Memahami akar neurologis di balik tantangan kognitif.',
          'Menerapkan teknik scaffolding eksternal untuk inisiasi tugas.',
          'Praktik self-compassion dalam mengelola ekspektasi dan regulasi diri.',
        ],
        fullContent: `Dunia bagi seorang individu dengan topik ${tag} sering kali digambarkan sebagai badai informasi yang konstan. Di satu sisi, otak neurodivergent diberkahi dengan kreativitas luar biasa, pemikiran divergen, serta kemampuan hyperfocus yang memukau pada hal-hal yang menarik minat mereka. Namun di sisi lain, regulasi dopamin di korteks prefrontal membuat tugas-tugas administratif, rutin, atau membosankan terasa seperti mendaki gunung es tanpa akhir.\n\n### 1. Memahami Akar Neurologis: Defisit Dopamin & Fungsi Eksekutif\nFungsi eksekutif adalah seperangkat proses mental yang mencakup memori kerja, fleksibilitas kognitif, pengendalian impuls, dan inisiasi tugas. Pada individu ${tag}, neurotransmiter dopamin—yang bertindak sebagai bahan bakar motivasi dan pengatur sistem penghargaan—tidak diproses seefisien pada otak neurotypical. Akibatnya, otak selalu mencari stimulasi instan.\n\n### 2. Fenomena Task Paralysis & Time Blindness\nDua tantangan terbesar yang sering dialami adalah task paralysis (kelumpuhan tugas) dan time blindness (buta waktu). Task paralysis terjadi ketika tugas tampak begitu besar sehingga memicu kecemasan dan respons "fight or flight" di amigdala, membuat tubuh membeku.\n\n### 3. Strategi Aksi Nyata untuk Keseharian\nUntuk mengatasi hambatan ini, kita memerlukan "scaffolding" (penyangga eksternal):\n- **Mikro-Langkah Absurd:** Pecah tugas menjadi bagian sekecil mungkin.\n- **Busur Waktu Visual:** Gunakan timer visual agar persepsi waktu dapat dirasakan secara fisik.\n- **Body Doubling:** Bekerja di dekat orang lain atau menyalakan suara latar.\n\n### 4. Menumbuhkan Welas Asih pada Diri Sendiri (Self-Compassion)\nSangat penting untuk menyadari bahwa penundaan atau kekacauan bukanlah cerminan dari kemalasan atau karakter buruk. Ini adalah perbedaan neurologis.`,
      });
    }
  });
  return all;
}

export const ExploreLiveView: React.FC<ExploreLiveViewProps> = ({ onBack, onAddTask }) => {
  const [searchQuery, setSearchQuery] = useState('adhd');
  const [displayLimit, setDisplayLimit] = useState<number>(20);
  const [articlesDb] = useState<ArticleItem[]>(() => buildLocalDb());

  // Artikel "live" dari endpoint /api/gemini/explore-adhd (Google Search
  // grounding via Gemini). Bila key belum diatur / gagal, tampilkan arsip
  // lokal dengan label offline — jangan pernah mengaku live padahal lokal.
  const [liveItems, setLiveItems] = useState<ArticleItem[]>([]);
  const [liveStatus, setLiveStatus] = useState<'loading' | 'live' | 'offline'>('loading');

  const fetchLive = async () => {
    setLiveStatus('loading');
    try {
      const res = await fetch('/api/gemini/explore-adhd', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({}),
      });
      const data = await res.json();
      if (!res.ok || data.error) throw new Error(data.error || 'gagal');
      const mapped: ArticleItem[] = [];
      (data.googleArticles || []).forEach((a: any, i: number) =>
        mapped.push({ id: `live-web-${i}`, title: a.title, snippet: a.snippet || '', source: a.source || 'Web', category: 'Live • Web', tag: searchQuery.trim().toLowerCase() || 'adhd', readTime: 'Artikel web', live: true })
      );
      (data.youtubeVideos || []).forEach((v: any, i: number) =>
        mapped.push({ id: `live-yt-${i}`, title: v.title, snippet: v.description || '', source: v.channel || 'YouTube', category: 'Live • YouTube', tag: searchQuery.trim().toLowerCase() || 'adhd', readTime: 'Video', live: true })
      );
      (data.instagramPosts || []).forEach((p: any, i: number) =>
        mapped.push({ id: `live-ig-${i}`, title: p.topic, snippet: p.summary || '', source: p.creator || 'Instagram', category: 'Live • Instagram', tag: searchQuery.trim().toLowerCase() || 'adhd', readTime: 'Postingan', live: true })
      );
      setLiveItems(mapped);
      setLiveStatus(data.fallback ? 'offline' : 'live');
    } catch {
      setLiveItems([]);
      setLiveStatus('offline');
    }
  };

  useEffect(() => {
    fetchLive();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Article Full View Modal State
  const [selectedArticle, setSelectedArticle] = useState<ArticleItem | null>(null);

  // Search History & Completed Items in localStorage (baca aman)
  const [searchHistory, setSearchHistory] = useState<string[]>(() =>
    loadStringList('differently_search_history', ['adhd', 'fokus', 'rsd', 'time blindness', 'prokrastinasi'])
  );

  const [completedItems, setCompletedItems] = useState<string[]>(() =>
    loadStringList('differently_completed_items', [])
  );

  useEffect(() => {
    localStorage.setItem('differently_search_history', JSON.stringify(searchHistory));
  }, [searchHistory]);

  useEffect(() => {
    localStorage.setItem('differently_completed_items', JSON.stringify(completedItems));
  }, [completedItems]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    const term = searchQuery.trim().toLowerCase();
    if (!searchHistory.includes(term)) {
      setSearchHistory(prev => [term, ...prev.slice(0, 9)]);
    }
    setDisplayLimit(20);
  };

  const toggleCompleteItem = (id: string) => {
    setCompletedItems(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const query = searchQuery.toLowerCase().trim();
  const filteredArticles = articlesDb.filter(
    art => art.title.toLowerCase().includes(query) || art.snippet.toLowerCase().includes(query) || art.tag.toLowerCase().includes(query) || art.category.toLowerCase().includes(query) || query === 'adhd'
  );

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-8 flex flex-col min-h-screen">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-[#9E9289] hover:text-[#F5EFEA] bg-[#261F1B] hover:bg-[#342C27] px-4 py-2 rounded-xl transition-colors border border-[#3A302A]"
        >
          <ArrowLeft className="w-4 h-4" /> Kembali
        </button>

        <h1 className="text-xl font-bold text-[#F5EFEA]">Eksplorasi Artikel ADHD</h1>
      </div>

      {/* Status Live / Offline — jujur soal sumber data */}
      <div className="bg-gradient-to-r from-[#261F1B] to-[#221B17] border border-[#E68A3E]/30 rounded-3xl p-6 mb-8 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#E68A3E]/20 border border-[#E68A3E]/40 flex items-center justify-center text-[#E68A3E]">
            <Flame className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#F5EFEA]">
              {liveStatus === 'live'
                ? 'Hasil live dari web, YouTube & Instagram (via AI)'
                : liveStatus === 'loading'
                  ? 'Mencari kabar terbaru seputar ADHD…'
                  : 'Mode offline: menampilkan arsip ringkasan edukasi'}
            </h3>
            <p className="text-xs text-[#9E9289]">
              {liveStatus === 'live'
                ? 'Di bawah ini hasil penelusuran terkini. Arsip ringkasan edukasi tetap tersedia di bawahnya.'
                : liveStatus === 'loading'
                  ? 'Bila fitur AI belum aktif, arsip lokal tetap bisa dibaca.'
                  : 'Fitur AI belum aktif (butuh GEMINI_API_KEY di server). Arsip di bawah ini adalah ringkasan edukasi yang ditulis tim Differently — bukan artikel jurnal.'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs px-3 py-1.5 bg-[#1A1512] rounded-xl border border-[#3A302A] text-[#E68A3E] font-medium flex items-center gap-1">
            <History className="w-3.5 h-3.5" /> {liveStatus === 'live' ? 'Live' : liveStatus === 'loading' ? 'Memuat…' : 'Arsip Offline'}
          </span>
          <button
            onClick={fetchLive}
            disabled={liveStatus === 'loading'}
            className="text-xs px-3 py-1.5 bg-[#1A1512] rounded-xl border border-[#3A302A] text-[#9E9289] hover:text-[#F5EFEA] font-medium flex items-center gap-1.5 disabled:opacity-50"
            title="Muat ulang hasil live"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Muat Ulang Live
          </button>
        </div>
      </div>

      {/* Search Bar & Tags */}
      <div className="bg-[#261F1B] border border-[#E68A3E]/40 rounded-3xl p-6 md:p-8 shadow-xl mb-8">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-5 h-5 text-[#E68A3E]" />
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#E68A3E]">Cari Topik ADHD</h3>
        </div>
        <form onSubmit={handleSearchSubmit} className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9E9289]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari topik ADHD (misal: adhd, fokus, rsd, time blindness, prokrastinasi)..."
            className="w-full bg-[#1A1512] border border-[#3A302A] rounded-2xl pl-12 pr-4 py-4 text-sm sm:text-base text-[#F5EFEA] placeholder-[#9E9289] focus:outline-hidden focus:border-[#E68A3E]"
          />
        </form>
        <div className="flex flex-wrap items-center gap-2 mt-3">
          <span className="text-xs text-[#9E9289]">Pilih Tag:</span>
          {LOCAL_TAGS.map(tag => (
            <button
              key={tag}
              onClick={() => { setSearchQuery(tag); setDisplayLimit(20); }}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                searchQuery.toLowerCase() === tag ? 'bg-[#E68A3E] text-white shadow-md' : 'bg-[#1A1512] text-[#9E9289] hover:text-[#F5EFEA]'
              }`}
            >
              #{tag}
            </button>
          ))}
        </div>
      </div>

      {/* Live results */}
      {liveItems.length > 0 && (
        <div className="space-y-4 mb-10">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-sm font-bold text-[#9E9289] uppercase tracking-wider">Hasil Live Terkini</h3>
            <span className="text-xs text-[#E68A3E]">{liveItems.length} hasil</span>
          </div>
          {liveItems.map((art) => (
            <div
              key={art.id}
              onClick={() => setSelectedArticle(art)}
              className="p-6 bg-[#261F1B] border border-[#E68A3E]/40 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-md transition-all cursor-pointer"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-[#E68A3E]/20 text-[#E68A3E] font-medium">
                    {art.category}
                  </span>
                  <span className="text-[10px] text-[#9E9289]">{art.source}</span>
                </div>
                <h4 className="text-base font-bold text-[#F5EFEA] mb-1 hover:text-[#E68A3E] transition-colors">{art.title}</h4>
                <p className="text-xs text-[#9E9289] leading-relaxed">{art.snippet}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Articles Feed — arsip lokal */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-2">
          <h3 className="text-sm font-bold text-[#9E9289] uppercase tracking-wider">Arsip Ringkasan Edukasi</h3>
          <span className="text-xs text-[#E68A3E]">Menampilkan {Math.min(displayLimit, filteredArticles.length)} dari {filteredArticles.length} • Arsip total {articlesDb.length} ringkasan</span>
        </div>

        <div className="space-y-4">
          {filteredArticles.slice(0, displayLimit).map((art, index) => {
            const isFinished = completedItems.includes(art.id);
            return (
              <div
                key={`${art.id}-${index}`}
                onClick={() => setSelectedArticle(art)}
                className="p-6 bg-[#261F1B] border border-[#3A302A] hover:border-[#E68A3E]/40 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-md transition-all cursor-pointer"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2" onClick={e => e.stopPropagation()}>
                    <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-[#E68A3E]/20 text-[#E68A3E] font-medium">
                      {art.category}
                    </span>
                    <span className="text-[10px] text-[#9E9289]">{art.source}</span>
                    <span className="text-[10px] text-[#E68A3E]">#{art.tag}</span>
                  </div>
                  <h4 className="text-base font-bold text-[#F5EFEA] mb-1 hover:text-[#E68A3E] transition-colors">{art.title}</h4>
                  <p className="text-xs text-[#9E9289] leading-relaxed">{art.snippet}</p>
                </div>

                <div className="flex items-center gap-3 self-end sm:self-center shrink-0" onClick={e => e.stopPropagation()}>
                  <button
                    onClick={() => toggleCompleteItem(art.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                      isFinished ? 'bg-emerald-600 text-white' : 'bg-[#1A1512] text-[#9E9289] hover:text-[#F5EFEA]'
                    }`}
                  >
                    <CheckCircle className="w-3.5 h-3.5" />
                    {isFinished ? 'Selesai ✓' : 'Selesai'}
                  </button>
                  <button
                    onClick={() => setSelectedArticle(art)}
                    className="px-4 py-2 bg-[#E68A3E] hover:bg-[#F2994A] text-white text-xs font-semibold rounded-xl shadow-md"
                  >
                    Baca →
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {displayLimit < filteredArticles.length && (
          <div className="text-center pt-8">
            <button
              onClick={() => setDisplayLimit(prev => prev + 20)}
              className="px-8 py-4 bg-gradient-to-r from-[#E68A3E] to-[#C26820] hover:from-[#F2994A] text-white text-xs sm:text-sm font-semibold rounded-2xl shadow-xl transition-all flex items-center gap-2 mx-auto"
            >
              <RefreshCw className="w-4 h-4" />
              Muat Lebih Banyak
            </button>
          </div>
        )}
      </div>

      {/* Article Full View Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-[#261F1B] border border-[#3A302A] rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] flex flex-col">
            <button
              onClick={() => setSelectedArticle(null)}
              className="absolute top-4 right-4 text-[#9E9289] hover:text-[#F5EFEA] p-2"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs px-3 py-1 rounded-full bg-[#E68A3E]/20 text-[#E68A3E] font-medium">
                {selectedArticle.category}
              </span>
              <span className="text-xs text-[#9E9289]">{selectedArticle.source}</span>
              <span className="text-xs text-[#E68A3E]">#{selectedArticle.tag}</span>
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-[#F5EFEA] mb-4 leading-snug">
              {selectedArticle.title}
            </h2>

            <div className="flex-1 overflow-y-auto custom-scrollbar space-y-6 pr-2">
              {selectedArticle.tldr && (
                <div className="bg-[#1A1512] border border-[#3A302A] rounded-2xl p-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#E68A3E] mb-2 flex items-center gap-2">
                    <BookOpen className="w-4 h-4" /> Inti Cepat (TL;DR)
                  </h4>
                  <ul className="space-y-1.5 text-xs text-[#F5EFEA]">
                    {selectedArticle.tldr.map((p, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-[#E68A3E] font-bold">•</span>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="text-sm text-[#9E9289] leading-relaxed whitespace-pre-line space-y-4">
                {selectedArticle.fullContent || selectedArticle.snippet}
              </div>
            </div>

            <div className="pt-4 border-t border-[#3A302A] flex items-center justify-between mt-6">
              <button
                onClick={() => {
                  onAddTask(`Pelajari artikel: ${selectedArticle.title}`);
                  showToast('Berhasil dijadikan tugas ke daftar To-Do!');
                }}
                className="px-4 py-2.5 bg-gradient-to-r from-[#E68A3E]/20 to-[#C26820]/20 text-[#E68A3E] border border-[#E68A3E]/40 rounded-xl text-xs font-semibold"
              >
                + Jadikan Tugas ke To-Do
              </button>
              <button
                onClick={() => setSelectedArticle(null)}
                className="px-6 py-2.5 bg-[#E68A3E] hover:from-[#F2994A] text-white text-xs font-semibold rounded-xl"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
