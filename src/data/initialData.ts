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
