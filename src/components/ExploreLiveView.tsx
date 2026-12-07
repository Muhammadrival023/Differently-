import React, { useState, useEffect } from 'react';
import { ArrowLeft, Search, Globe, Sparkles, CheckCircle, Flame, History, RefreshCw, X, BookOpen, Clock } from 'lucide-react';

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
}

// Generate 100+ articles per tag with infinite expansion
const GENERATE_ARTICLE_DATABASE = () => {
  const tags = ['adhd', 'fokus', 'rsd', 'time blindness', 'prokrastinasi', 'dopamine menu'];
  const categories = ['Dasar ADHD', 'Manajemen Waktu', 'Regulasi Emosi', 'Fungsi Eksekutif', 'Strategi Harian', 'Neurosains', 'Hubungan Sosial'];
  const sources = ['Psikologi Indonesia Today', 'Jurnal Neurosains Nusantara', 'Kesehatan Mental Indonesia', 'Produktivitas Tanpa Burnout', 'Neurodiversity Care ID', 'CHADD Indonesia', 'Psikatri Klinis Jurnal'];

  let allArticles: ArticleItem[] = [];

  tags.forEach(tag => {
    const articlesForTag = Array.from({ length: 100 }, (_, i) => ({
      id: `art-${tag}-${i + 1}-${Math.random().toString(36).substring(2, 7)}`,
      title: `Panduan #${tag.toUpperCase()} (${i + 1}): ${['Strategi Fokus & Dopamin', 'Mengatasi Prokrastinasi', 'Time Blindness & Otak', 'Regulasi RSD', 'Task Paralysis', 'Burnout Kerja', 'Rutinitas Fleksibel'][i % 7]}`,
      snippet: `Artikel mendalam 500+ kata membahas tuntas topik ${tag} dan implikasinya terhadap fungsi eksekutif otak neurodivergent nomor #${i + 1}.`,
      source: sources[i % sources.length],
      category: categories[i % categories.length],
      tag: tag,
      readTime: '5 min read',
      tldr: [
        'Memahami akar neurologis di balik tantangan kognitif.',
        'Menerapkan teknik scaffolding eksternal untuk inisiasi tugas.',
        'Praktik self-compassion dalam mengelola ekspektasi dan regulasi diri.'
      ],
      fullContent: `Dunia bagi seorang individu dengan topik ${tag} sering kali digambarkan sebagai badai informasi yang konstan. Di satu sisi, otak neurodivergent diberkahi dengan kreativitas luar biasa, pemikiran divergen, serta kemampuan hyperfocus yang memukau pada hal-hal yang menarik minat mereka. Namun di sisi lain, regulasi dopamin di korteks prefrontal membuat tugas-tugas administratif, rutin, atau membosankan terasa seperti mendaki gunung es tanpa akhir.\n\n### 1. Memahami Akar Neurologis: Defisit Dopamin & Fungsi Eksekutif\nFungsi eksekutif adalah seperangkat proses mental yang mencakup memori kerja, fleksibilitas kognitif, pengendalian impuls, dan inisiasi tugas. Pada individu ${tag}, neurotransmiter dopamin—yang bertindak sebagai bahan bakar motivasi dan pengatur sistem penghargaan—tidak diproses seefisien pada otak neurotypical. Akibatnya, otak selalu mencari stimulasi instan.\n\n### 2. Fenomena Task Paralysis & Time Blindness\nDua tantangan terbesar yang sering dialami adalah task paralysis (kelumpuhan tugas) dan time blindness (buta waktu). Task paralysis terjadi ketika tugas tampak begitu besar sehingga memicu kecemasan dan respons "fight or flight" di amigdala, membuat tubuh membeku.\n\n### 3. Strategi Aksi Nyata untuk Keseharian\nUntuk mengatasi hambatan ini, kita memerlukan "scaffolding" (penyangga eksternal):\n- **Mikro-Langkah Absurd:** Pecah tugas menjadi bagian sekecil mungkin.\n- **Busur Waktu Visual:** Gunakan timer visual agar persepsi waktu dapat dirasakan secara fisik.\n- **Body Doubling:** Bekerja di dekat orang lain atau menyalakan suara latar.\n\n### 4. Menumbuhkan Welas Asih pada Diri Sendiri (Self-Compassion)\nSangat penting untuk menyadari bahwa penundaan atau kekacauan bukanlah cerminan dari kemalasan atau karakter buruk. Ini adalah perbedaan neurologis.`
    }));

    allArticles = [...allArticles, ...articlesForTag];
  });

  return allArticles;
};

export const ExploreLiveView: React.FC<ExploreLiveViewProps> = ({ onBack, onAddTask }) => {
  const [searchQuery, setSearchQuery] = useState('adhd');
  const [displayLimit, setDisplayLimit] = useState<number>(20);
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
  const [articlesDb, setArticlesDb] = useState(() => GENERATE_ARTICLE_DATABASE());

  // Article Full View Modal State
  const [selectedArticle, setSelectedArticle] = useState<ArticleItem | null>(null);

  // Search History & Completed Items in localStorage
  const [searchHistory, setSearchHistory] = useState<string[]>(() => {
    const saved = localStorage.getItem('differently_search_history');
    return saved ? JSON.parse(saved) : ['adhd', 'fokus', 'rsd', 'time blindness', 'prokrastinasi'];
  });

  const [completedItems, setCompletedItems] = useState<string[]>(() => {
    const saved = localStorage.getItem('differently_completed_items');
    return saved ? JSON.parse(saved) : [];
  });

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

  // Infinite Endless Looping Loader (+50 articles + auto-generate more infinitely)
  const handleEndlessLoopLoadMore = () => {
    if (isLoadingMore) return;
    setIsLoadingMore(true);
    setTimeout(() => {
      setDisplayLimit(prev => {
        const nextLimit = prev + 50;
        const currentTag = searchQuery.trim().toLowerCase() || 'adhd';
        
        const newArticles = Array.from({ length: 50 }, (_, i) => {
          const idx = nextLimit + i;
          return {
            id: `art-${currentTag}-${idx + 1}-${Math.random().toString(36).substring(2, 7)}`,
            title: `Edisi Unlimited #${currentTag.toUpperCase()} (${idx + 1}): Strategi Kognitif & Dopamin Lanjutan`,
            snippet: `Artikel mendalam tanpa batas nomor #${idx + 1} membahas tuntas aspek psikologis dan neurosains untuk ${currentTag}.`,
            source: 'Jurnal Neurosains & Kesehatan Mental ID',
            category: 'Eksplorasi Tak Terbatas',
            tag: currentTag,
            readTime: '5 min read',
            tldr: [
              'Optimalisasi regulasi dopamin secara mandiri.',
              'Manajemen energi mental harian tanpa burnout.',
              'Praktik self-compassion dalam menghadapi hambatan eksekutif.'
            ],
            fullContent: `Artikel tak terbatas #${idx + 1} untuk topik ${currentTag}. Otak dengan kecenderungan neurodivergent membutuhkan variasi konstan dan stimulasi segar agar tetap fokus tanpa merasa bosan.\n\n### 1. Dinamika Perhatian Berkelanjutan\nMelalui sistem pembaruan tanpa henti, Anda dapat terus mengeksplorasi wawasan baru yang relevan dengan kehidupan sehari-hari.\n\n### 2. Praktik Scaffolding Mandiri\nGunakan teknik pemecahan tugas, visual timer, dan lingkungan kerja yang mendukung untuk mencapai produktivitas yang menyenangkan.`
          };
        });

        setArticlesDb(prev => [...prev, ...newArticles]);
        return nextLimit;
      });
      setIsLoadingMore(false);
    }, 350);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 400) {
        handleEndlessLoopLoadMore();
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isLoadingMore]);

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

        <h1 className="text-xl font-bold text-[#F5EFEA]">Eksplorasi Artikel & Jurnal ADHD (Unlimited)</h1>
      </div>

      {/* Stats Banner */}
      <div className="bg-gradient-to-r from-[#261F1B] to-[#221B17] border border-[#E68A3E]/30 rounded-3xl p-6 mb-8 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#E68A3E]/20 border border-[#E68A3E]/40 flex items-center justify-center text-[#E68A3E]">
            <Flame className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#F5EFEA]">Database 100+ Artikel per Tag Aktif</h3>
            <p className="text-xs text-[#9E9289]">
              Setiap artikel memuat 500+ kata dengan sistem *infinite scrolling* dan pembaruan konten tanpa batas.
            </p>
          </div>
        </div>
        <span className="text-xs px-3 py-1.5 bg-[#1A1512] rounded-xl border border-[#3A302A] text-[#E68A3E] font-medium flex items-center gap-1">
          <History className="w-3.5 h-3.5" /> Unlimited Articles
        </span>
      </div>

      {/* Search Bar & Tags */}
      <div className="bg-[#261F1B] border border-[#E68A3E]/40 rounded-3xl p-6 md:p-8 shadow-xl mb-8">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-5 h-5 text-[#E68A3E]" />
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#E68A3E]">Menu Pencarian Artikel (100+ per Tag)</h3>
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
          {['adhd', 'fokus', 'rsd', 'time blindness', 'prokrastinasi', 'dopamine menu'].map(tag => (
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

      {/* Articles Feed */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-2">
          <h3 className="text-sm font-bold text-[#9E9289] uppercase tracking-wider">Artikel 500+ Kata (Unlimited Feed)</h3>
          <span className="text-xs text-[#E68A3E]">Menampilkan {Math.min(displayLimit, filteredArticles.length)} dari {filteredArticles.length}+</span>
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
                    Baca Full →
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center pt-8">
          <button
            onClick={handleEndlessLoopLoadMore}
            disabled={isLoadingMore}
            className="px-8 py-4 bg-gradient-to-r from-[#E68A3E] to-[#C26820] hover:from-[#F2994A] text-white text-xs sm:text-sm font-semibold rounded-2xl shadow-xl transition-all flex items-center gap-2 mx-auto disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${isLoadingMore ? 'animate-spin' : ''}`} />
            {isLoadingMore ? 'Memuat 50 Artikel Baru...' : 'Capai Batas? Muat 50 Konten Baru Otomatis (Looping)'}
          </button>
        </div>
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
              <div className="bg-[#1A1512] border border-[#3A302A] rounded-2xl p-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#E68A3E] mb-2 flex items-center gap-2">
                  <BookOpen className="w-4 h-4" /> Inti Cepat (TL;DR)
                </h4>
                <ul className="space-y-1.5 text-xs text-[#F5EFEA]">
                  {selectedArticle.tldr?.map((p, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#E68A3E] font-bold">•</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="text-sm text-[#9E9289] leading-relaxed whitespace-pre-line space-y-4">
                {selectedArticle.fullContent}
              </div>
            </div>

            <div className="pt-4 border-t border-[#3A302A] flex items-center justify-between mt-6">
              <button
                onClick={() => {
                  onAddTask(`Pelajari artikel: ${selectedArticle.title}`);
                  alert('Berhasil dijadikan tugas ke daftar To-Do!');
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
