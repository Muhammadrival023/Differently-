import { Article, Sticker, TrackerItem, Routine, Project } from '../types';

export const INITIAL_ARTICLES: Article[] = [
  {
    id: 'art-1',
    title: 'Memahami ADHD Paralysis: Kenapa Otak Terasa Terkunci Saat Harus Memulai?',
    category: 'Fungsi Eksekutif',
    readTime: '3 min read',
    tldr: [
      'ADHD paralysis terjadi akibat kelebihan beban kognitif dan defisit dopamin untuk memulai aksi.',
      'Bukan karena malas, melainkan sistem "rem dan gas" di korteks prefrontal mengalami gesekan.',
      'Solusi terbaik: Turunkan ekspektasi, lakukan teknik "mikro-langkah" 2 menit.'
    ],
    content: `Pernahkah Anda menatap layar kosong selama berjam-jam, tahu persis apa yang harus dikerjakan, tetapi tangan terasa berat untuk bergerak? Ini bukan kemalasan. Ini adalah ADHD paralysis — kondisi di mana sistem eksekutif otak mengalami "traffic jam" kognitif.\n\nPada otak neurotypical, tugas dipecah secara otomatis dan dorongan dopamin mengalir saat mengantisipasi penyelesaian tugas. Pada otak ADHD, defisit neurotransmiter dopamin membuat tugas besar tampak seperti gunung Everest yang tidak berujung.\n\nStrategi mengatasi paralysis:\n1. Externalize your thoughts: Tuliskan semua kekacauan di kepala ke kertas.\n2. Reduksi ukuran tugas menjadi "langkah absurdly kecil" (misal: bukan "buat laporan", tapi "buka aplikasi Word dan ketik satu judul").\n3. Body Doubling: Bekerja di dekat orang lain atau menyalakan suara latar ambient.`,
    journalReference: 'Bacaan lanjutan umum: Journal of Attention Disorders — artikel ini ringkasan edukasi, bukan kutipan paper spesifik.',
    bookmarked: true
  },
  {
    id: 'art-2',
    title: 'Time Blindness: Mengapa 5 Menit Terasa Seperti 1 Jam bagi Otak ADHD?',
    category: 'Manajemen Waktu',
    readTime: '2 min read',
    tldr: [
      'Otak ADHD hidup dalam dua dimensi waktu: "Sekarang" dan "Bukan Sekarang".',
      'Kurangnya persepsi waktu internal membuat perencanaan jangka panjang terasa abstrak.',
      'Penggunaan visual timer dan alarm transisi adalah kunci utama adaptasi.'
    ],
    content: `Bagi kebanyakan orang, waktu berjalan linier seperti sungai yang mengalir konstan. Bagi individu ADHD, waktu terasa elastis: "Now" atau "Not Now". Jika sesuatu tidak terjadi sekarang, hal itu seolah tidak nyata.\n\nHal ini menjelaskan mengapa janji pukul 3 sore sering kali terasa sangat jauh di pagi hari, hingga tiba-tiba waktu tersisa 10 menit dan kepanikan melanda.\n\nSolusi Praktis:\n- Gunakan busur waktu visual (visual time awareness) yang memperlihatkan porsi waktu yang tersisa secara fisik.\n- Pasang alarm transisi 10 menit sebelum berangkat atau beralih aktivitas.`,
    journalReference: 'Bacaan lanjutan umum: DSM-5-TR & JAMA Psychiatry — artikel ini ringkasan edukasi, bukan kutipan paper spesifik.',
    bookmarked: false
  },
  {
    id: 'art-3',
    title: 'Rejection Sensitive Dysphoria (RSD): Saat Kritik Kecil Terasa Seperti Tusukan Fisik',
    category: 'Regulasi Emosi',
    readTime: '3 min read',
    tldr: [
      'RSD adalah pengalaman emosional ekstrem akibat penolakan, kritik, atau bahkan persepsi penolakan.',
      'Sensasi nyeri emosional ini sangat nyata secara neurologis pada sistem limbik.',
      'Penting untuk mengenali dan memvalidasi emosi tanpa langsung menghakimi diri sendiri.'
    ],
    content: `Rejection Sensitive Dysphoria (RSD) memicu gelombang rasa sakit emosional yang intens ketika seseorang dengan ADHD merasa dikritik, diabaikan, atau gagal memenuhi ekspektasi orang lain.\n\nSistem saraf merespons situasi sosial ini dengan tingkat keparahan yang mirip dengan cedera fisik. Hal ini sering membuat individu ADHD menjadi perfectionist atau justru menghindari situasi sosial.\n\nCara mengatasi:\n- Berikan jeda 10 menit sebelum merespons kritik.\n- Sadari bahwa emosi ini adalah bagian dari neurobiologi ADHD, bukan cerminan nilai diri Anda sesungguhnya.`,
    journalReference: 'Bacaan lanjutan umum: The Lancet Psychiatry — artikel ini ringkasan edukasi, bukan kutipan paper spesifik.',
    bookmarked: false
  },
  {
    id: 'art-4',
    title: 'Dopamine Menu: Cara Sehat Mengisi Bahan Bakar Fokus Tanpa Burnout',
    category: 'Strategi Harian',
    readTime: '2 min read',
    tldr: [
      'Otak ADHD haus akan dopamin untuk dapat mempertahankan atensi pada tugas yang membosankan.',
      'Dopamine Menu membagi aktivitas penyegar energi menjadi: Makanan pembuka, Menu utama, Pendamping, dan Makanan penutup.',
      'Membantu merencanakan stimulasi sehat sebelum kehabisan energi (dopamine crash).'
    ],
    content: `Bayangkan otak Anda seperti mobil hybrid yang membutuhkan jenis bahan bakar spesifik. Dopamine Menu adalah daftar personal aktivitas cepat yang memberi dorongan dopamin sehat tanpa memicu kecanduan layar atau doomscrolling.\n\nStruktur Menu:\n- **Appetizers (5 menit):** Peregangan, minum air dingin, mendengarkan 1 lagu favorit.\n- **Entrees (15-30 menit):** Jalan santai di taman, merapikan meja kerja.\n- **Sides (durasi fleksibel):** Lilin aromaterapi, pencahayaan hangat.\n- **Desserts (sesekali):** Makanan favorit atau camilan manis dalam porsi sadar.`,
    journalReference: 'Bacaan lanjutan umum: Journal of Clinical Psychology — artikel ini ringkasan edukasi, bukan kutipan paper spesifik.',
    bookmarked: true
  },
  {
    id: 'art-5',
    title: 'Body Doubling: Kekuatan Kehadiran Tenang untuk Menyelesaikan Pekerjaan',
    category: 'Fungsi Eksekutif',
    readTime: '2 min read',
    tldr: [
      'Body doubling adalah metode mengerjakan tugas bersama orang lain (atau suara latar) tanpa harus berinteraksi.',
      'Kehadiran pihak lain menciptakan jangkar eksternal yang menjaga fokus.',
      'Sangat efektif untuk mengatasi rasa kesepian saat bekerja jarak jauh.'
    ],
    content: `Body doubling adalah salah satu cheat code paling ampuh dalam produktivitas ADHD. Kehadiran fisik atau virtual seseorang yang juga sedang fokus mengerjakan sesuatu memberikan jangkar psikologis.\n\nAnda tidak merasa sendirian menghadapi gunung tugas. Bahkan, rekaman video working session atau kafe yang tenang sudah cukup membantu otak masuk ke mode produktif.`,
    journalReference: 'Bacaan lanjutan umum: Archives of General Psychiatry — artikel ini ringkasan edukasi, bukan kutipan paper spesifik.',
    bookmarked: false
  },
  // Seri "Fungsi Eksekutif untuk Pemula" — 5 artikel pendek, bahasa
  // sehari-hari. Edukasi umum saja; tanpa angka/statistik yang dikarang.
  {
    id: 'art-fe-1',
    title: 'Fungsi Eksekutif untuk Pemula (1): Apa Itu Memori Kerja?',
    category: 'Fungsi Eksekutif',
    readTime: '2 min read',
    tldr: [
      'Memori kerja adalah "papan tulis" sementara di kepala untuk menyimpan dan mengolah informasi.',
      'Pada ADHD, papan tulis ini lebih kecil — makanya instruksi panjang mudah hilang di tengah jalan.',
      'Solusi: tuliskan, jangan dihafal. Papan tulis di luar kepala lebih bisa diandalkan.'
    ],
    content: `Bayangkan memori kerja seperti papan tulis kecil di kepala. Saat seseorang memberimu tiga instruksi sekaligus, papan tulis itu menampung ketiganya sementara kamu mengerjakan satu per satu.\n\nPada banyak orang dengan ADHD, papan tulis ini terasa lebih kecil atau lebih cepat terhapus. Bukan karena tidak mendengarkan — melainkan karena kapasitas sementaranya memang terbatas. Instruksi ketiga sering hilang sebelum instruksi pertama selesai.\n\nYang membantu: pindahkan beban dari kepala ke luar. Tulis instruksi di kertas atau aplikasi, kerjakan satu per satu, dan centang yang sudah selesai. Papan tulis di luar kepala tidak akan terhapus sendiri.`,
    journalReference: 'Bacaan lanjutan umum: Journal of Attention Disorders — artikel ini ringkasan edukasi, bukan kutipan paper spesifik.',
    bookmarked: false
  },
  {
    id: 'art-fe-2',
    title: 'Fungsi Eksekutif untuk Pemula (2): Kontrol Impuls, Rem yang Sering Terlambat',
    category: 'Fungsi Eksekutif',
    readTime: '2 min read',
    tldr: [
      'Kontrol impuls adalah kemampuan menahan respons pertama agar sempat berpikir.',
      'Pada ADHD, "rem" ini sering terlambat — kata keluar dulu, penyesalan kemudian.',
      'Jeda 10 detik sebelum merespons memberi rem itu waktu bekerja.'
    ],
    content: `Kontrol impuls sering digambarkan sebagai rem. Saat ada dorongan untuk menyela, membeli sesuatu, atau mengirim pesan yang pedas, rem itulah yang memberi jeda sepersekian detik untuk berpikir dulu.\n\nPada otak ADHD, rem ini bekerja lebih lambat. Dorongan sering sampai ke tindakan sebelum sempat ditimbang. Hasilnya: kata-kata yang sebenarnya tidak dimaksudkan, atau keputusan yang disesali setelahnya.\n\nJeda adalah latihannya. Bukan menahan diri dengan keras, melainkan memberi ruang: hitung sampai sepuluh, tarik napas, atau tulis dulu balasannya dan kirim setelah sepuluh menit. Rem yang lambat tetap bisa bekerja bila diberi waktu.`,
    journalReference: 'Bacaan lanjutan umum: Journal of Attention Disorders — artikel ini ringkasan edukasi, bukan kutipan paper spesifik.',
    bookmarked: false
  },
  {
    id: 'art-fe-3',
    title: 'Fungsi Eksekutif untuk Pemula (3): Perencanaan — dari Gunung ke Anak Tangga',
    category: 'Fungsi Eksekutif',
    readTime: '2 min read',
    tldr: [
      'Perencanaan adalah kemampuan memecah tujuan besar menjadi langkah kecil yang berurutan.',
      'Otak ADHD sering melihat tugas sebagai satu gunung — makanya terasa mustahil dimulai.',
      'Ubah gunung menjadi anak tangga: satu langkah kecil yang bisa dilakukan dalam 2 menit.'
    ],
    content: `Tugas besar sering terasa seperti gunung: "buat laporan", "rapikan rumah", "siapkan presentasi". Dilihat dari kejauhan, gunung itu menakutkan — dan otak memilih tidak mendaki sama sekali.\n\nPerencanaan adalah seni mengubah gunung menjadi anak tangga. Bukan "buat laporan", melainkan: buka dokumen, tulis satu judul, tulis satu paragraf. Setiap anak tangga cukup kecil untuk dinaiki tanpa berpikir panjang.\n\nCoba sekarang: ambil satu tugas yang sedang kamu hindari, lalu tulis tiga anak tangga pertamanya — masing-masing tidak lebih dari 2 menit. Naiki anak tangga pertama saja. Sisanya bisa menunggu.`,
    journalReference: 'Bacaan lanjutan umum: Journal of Attention Disorders — artikel ini ringkasan edukasi, bukan kutipan paper spesifik.',
    bookmarked: false
  },
  {
    id: 'art-fe-4',
    title: 'Fungsi Eksekutif untuk Pemula (4): Fleksibilitas — Saat Rencana Berubah di Tengah Jalan',
    category: 'Fungsi Eksekutif',
    readTime: '2 min read',
    tldr: [
      'Fleksibilitas kognitif adalah kemampuan berpindah rencana saat keadaan berubah.',
      'Otak ADHD bisa "macet" di satu rencana — perubahan mendadak terasa seperti gangguan besar.',
      'Siapkan rencana B sejak awal, supaya perubahan bukan kejutan.'
    ],
    content: `Kamu sudah merencanakan harimu dengan rapi. Lalu rapat dadakan muncul, atau tugas berubah di tengah jalan — dan seisi harimu terasa runtuh. Bukan karena harinya hancur, melainkan karena otak sulit berpindah dari rencana A ke rencana B.\n\nFleksibilitas kognitif adalah kemampuan berpindah jalur itu. Pada ADHD, perpindahan jalur sering terasa berat: ada rasa macet, kesal, atau justru membeku.\n\nYang membantu: tulis rencana B sebelum dibutuhkan. "Bila rapat dadakan muncul, maka tugas utama digeser ke sore." Rencana cadangan mengubah kejutan menjadi sekadar belokan.`,
    journalReference: 'Bacaan lanjutan umum: Journal of Attention Disorders — artikel ini ringkasan edukasi, bukan kutipan paper spesifik.',
    bookmarked: false
  },
  {
    id: 'art-fe-5',
    title: 'Fungsi Eksekutif untuk Pemula (5): Regulasi Emosi — Kenapa Perasaan Terasa Lebih Besar',
    category: 'Fungsi Eksekutif',
    readTime: '2 min read',
    tldr: [
      'Regulasi emosi adalah kemampuan mengenali, menamai, dan menenangkan perasaan.',
      'Banyak orang ADHD merasakan emosi lebih intens — kritik kecil bisa terasa besar.',
      'Menamai perasaan ("aku kecewa") adalah langkah pertama sebelum perasaan itu menguasai.'
    ],
    content: `Pernahkah kritik kecil membuat harimu terasa hancur? Atau penolakan ringan terasa seperti ditolak sepenuhnya? Banyak orang dengan ADHD mengalami emosi dengan intensitas yang lebih besar — dan lebih lama meredanya.\n\nIni bukan kelemahan karakter. Regulasi emosi adalah bagian dari fungsi eksekutif: otak yang sama yang mengatur fokus juga mengatur perasaan. Saat sistem itu bekerja lebih keras, perasaan pun terasa lebih besar.\n\nLangkah pertama yang paling sederhana: beri nama perasaanmu. "Aku kecewa." "Aku takut." Menamai tidak menghilangkan perasaan itu, tetapi memberi jarak — dan dari jarak itu, kamu bisa memilih apa yang dilakukan selanjutnya.`,
    journalReference: 'Bacaan lanjutan umum: The Lancet Psychiatry — artikel ini ringkasan edukasi, bukan kutipan paper spesifik.',
    bookmarked: false
  },
  {
    id: 'art-myth-1',
    title: 'Mitos vs Fakta ADHD: 5 Kesalahpahaman yang Masih Sering Dipercaya',
    category: 'Strategi Harian',
    readTime: '3 min read',
    tldr: [
      'Mitos: ADHD itu kurang disiplin. Faktanya: ini perbedaan cara kerja otak, bukan soal kemauan.',
      'Mitos: ADHD hanya dialami anak-anak. Faktanya: banyak orang dewasa yang mengalaminya — sering tanpa sadar.',
      'Mitos: orang ADHD tidak bisa fokus sama sekali. Faktanya: mereka bisa hiperfokus pada hal yang menarik.'
    ],
    content: `Mitos 1 — "ADHD itu cuma kurang disiplin."\nFakta: ADHD berkaitan dengan cara kerja fungsi eksekutif di otak — memori kerja, kontrol impuls, dan pengaturan perhatian. Banyak orang dengan ADHD justru bekerja sangat keras, tetapi sistem pendukungnya berbeda. Disiplin saja tidak menyelesaikan perbedaan neurologis.\n\nMitos 2 — "ADHD hanya dialami anak-anak, nanti hilang sendiri."\nFakta: banyak orang dewasa yang mengalami ADHD — sebagian baru menyadarinya saat dewasa, ketika tuntutan pekerjaan dan kehidupan menumpuk. Gejalanya bisa berubah bentuk, tetapi tidak serta-merta hilang.\n\nMitos 3 — "Orang ADHD tidak bisa fokus sama sekali."\nFakta: justru sebaliknya kadang terjadi — hiperfokus. Saat sesuatu menarik, orang dengan ADHD bisa tenggelam berjam-jam dan lupa waktu. Tantangannya bukan "tidak bisa fokus", melainkan mengatur fokus itu.\n\nMitos 4 — "ADHD itu karena terlalu banyak main gawai."\nFakta: gawai bisa memperburuk distraksi, tetapi bukan penyebab ADHD. Menyalahkan gawai saja membuat akar masalahnya tidak pernah disentuh.\n\nMitos 5 — "Obat atau terapi sekali jalan langsung sembuh."\nFakta: ADHD adalah kondisi yang dikelola, bukan disembuhkan dalam sekali jalan. Strategi, rutinitas, dukungan lingkungan, dan — bila diperlukan — penanganan profesional adalah perjalanan panjang, bukan perbaikan instan.\n\nArtikel ini edukasi umum. Bila kamu merasa gejalanya akrab, penilaian yang berhak menentukannya adalah profesional kesehatan — lihat Pusat Bantuan di aplikasi ini.`,
    journalReference: 'Bacaan lanjutan umum: Journal of Attention Disorders & CHADD — artikel ini ringkasan edukasi, bukan kutipan paper spesifik.',
    bookmarked: false
  }
];

export const INITIAL_TRACKERS: TrackerItem[] = [
  { id: 'tr-1', time: '07:00', title: 'Segelas air putih segar', category: 'water', completed: true },
  { id: 'tr-2', time: '08:00', title: 'Sarapan bernutrisi & protein', category: 'meal', completed: true },
  { id: 'tr-3', time: '10:30', title: 'Segelas air putih / hidrasi', category: 'water', completed: false },
  { id: 'tr-4', time: '12:00', title: 'Makan siang & istirahat sejenak', category: 'meal', completed: false },
  { id: 'tr-5', time: '14:30', title: 'Segelas air putih & peregangan', category: 'water', completed: false },
  { id: 'tr-6', time: '17:30', title: 'Segelas air putih sore', category: 'water', completed: false },
  { id: 'tr-7', time: '18:30', title: 'Makan malam hangat', category: 'meal', completed: false },
  { id: 'tr-8', time: '21:00', title: 'Waktunya bersiap rileks & lepas layar', category: 'med', completed: false }
];

export const INITIAL_ROUTINES: Routine[] = [
  { id: 'rt-1', title: 'Morning Check-in & Niat Hari Ini', type: 'todo', frequency: 'daily', time: '07:30', completedToday: true },
  { id: 'rt-2', title: 'Sesi Fokus Pagi (2 Pomodoro)', type: 'timer', pomodoros: 2, frequency: 'daily', time: '09:00', completedToday: false },
  { id: 'rt-3', title: 'Merapikan Meja & Brain Dump', type: 'todo', frequency: 'daily', time: '16:00', completedToday: false }
];

export const INITIAL_STICKERS: Sticker[] = [
  { id: 'st-1', name: 'Otak Cemerlang', category: 'Neurodiversitas', icon: '🧠', unlocked: true, description: 'Terbuka saat pertama kali masuk aplikasi.' },
  { id: 'st-2', name: 'Daun Harmoni', category: 'Alam & harian', icon: '🌿', unlocked: true, description: 'Menyelesaikan sesi fokus pertama.' },
  { id: 'st-3', name: 'Secangkir Kopi Hangat', category: 'Makanan', icon: '☕', unlocked: false, description: 'Selesaikan 3 tugas dalam sehari.' },
  { id: 'st-4', name: 'Kucing Zen', category: 'Hewan', icon: '🐱', unlocked: false, description: 'Gunakan Ambient Sound selama 15 menit.' },
  { id: 'st-5', name: 'Bintang Fokus', category: 'Fokus & tugas', icon: '⭐', unlocked: false, description: 'Selesaikan semua tracker harian.' },
  { id: 'st-6', name: 'Pelukan Hangat', category: 'Suasana hati', icon: '🤗', unlocked: false, description: 'Gunakan Mode Curhat untuk pertama kali.' },
  { id: 'st-7', name: 'Kata Bijak', category: 'Kata', icon: '💬', unlocked: false, description: 'Baca Artikel Harian sampai selesai.' },
  { id: 'st-8', name: 'Kupu-Kupu Tenang', category: 'Alam & harian', icon: '🦋', unlocked: false, description: 'Capai Level 2.' }
];

export const INITIAL_PROJECTS: Project[] = [
  { id: 'proj-1', name: 'Pekerjaan Utama', color: '#E68A3E', summary: 'Proyek harian, laporan, dan meeting penting.', details: 'Fokus pada pencapaian milestone utama tanpa terdistraksi.' },
  { id: 'proj-2', name: 'Pengembangan Diri', color: '#4A90E2', summary: 'Membaca artikel, jurnal, dan belajar skill baru.', details: 'Luangkan 15 menit sehari untuk refleksi dan edukasi.' },
  { id: 'proj-3', name: 'Kesehatan & Pikiran', color: '#50E3C2', summary: 'Hidrasi, olahraga ringan, dan journaling emosi.', details: 'Menjaga keseimbangan energi mental dan fisik.' }
];
