import React, { useState } from 'react';
import { ArrowLeft, HeartHandshake, PhoneCall, BookOpen, Clock, ShieldAlert } from 'lucide-react';

interface HelpCenterViewProps {
  onBack: () => void;
}

// Pusat Bantuan & "Kapan ke Profesional".
// Edukasi umum saja — BUKAN diagnosis, BUKAN terapi, BUKAN pengganti
// bantuan profesional. Tidak menyebut lembaga atau nomor telepon spesifik
// yang belum terverifikasi; arahannya umum dan bisa dicek siapa pun.
export const HelpCenterView: React.FC<HelpCenterViewProps> = ({ onBack }) => {
  const [pauseOpen, setPauseOpen] = useState(false);

  const signs = [
    'Kesulitan fokus atau mengatur emosi sudah mengganggu pekerjaan, kuliah, atau hubunganmu sehari-hari.',
    'Kamu sering merasa kewalahan sampai sulit tidur, makan, atau menjalani rutinitas biasa.',
    'Strategi yang sudah dicoba (timer, rutinitas, catatan) tidak lagi membantu setelah beberapa minggu.',
    'Emosi sering memuncak dan sulit kembali tenang, sampai mengganggu orang di sekitarmu.',
    'Kamu mulai menghindari tugas, orang, atau tempat karena takut gagal atau dinilai.',
    'Muncul pikiran untuk menyakiti diri sendiri — ini tanda untuk segera mencari bantuan, bukan menunggu.',
  ];

  const steps = [
    {
      title: 'Ceritakan ke orang yang kamu percaya',
      body: 'Keluarga, pasangan, atau teman dekat. Kamu tidak harus menjelaskan semuanya sekaligus — cukup mulai dengan "aku sedang kesulitan".',
    },
    {
      title: 'Datangi dokter umum / puskesmas terdekat',
      body: 'Dokter umum bisa mendengarkan keluhanmu dan merujuk ke psikolog atau psikiater bila diperlukan. Ini jalur yang umum dan wajar.',
    },
    {
      title: 'Minta penilaian profesional',
      body: 'Psikolog dan psikiater yang menilai ADHD dan kesehatan mental lewat wawancara dan pemeriksaan — bukan lewat kuis di aplikasi. Aplikasi ini tidak bisa mendiagnosis.',
    },
    {
      title: 'Bila merasa tidak aman, segera datangi IGD',
      body: 'Bila kamu merasa tidak aman terhadap dirimu sendiri, jangan menunggu. Datangi instalasi gawat darurat rumah sakit terdekat atau minta orang terdekat menemanimu ke sana.',
    },
  ];

  const pauseSteps = [
    { time: '0–30 detik', text: 'Berhenti. Letakkan apa pun yang sedang dipegang. Tarik napas pelan lewat hidung, hembuskan lewat mulut.' },
    { time: '30–60 detik', text: 'Beri nama perasaanmu dengan satu kata: "marah", "kecewa", "takut", atau "lelah". Tidak perlu dianalisis.' },
    { time: '60–90 detik', text: 'Tanyakan ke diri sendiri: "apa satu hal kecil yang bisa kulakukan sekarang?" — minum air, jalan sebentar, atau diam dulu.' },
    { time: 'Setelah 90 detik', text: 'Bila sudah agak tenang, lanjutkan harimu. Bila emosi masih memuncak atau sering tidak terkendali, lihat tanda-tanda di atas dan pertimbangkan bantuan profesional.' },
  ];

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 flex flex-col min-h-screen">
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-[#9E9289] hover:text-[#F5EFEA] bg-[#261F1B] hover:bg-[#342C27] px-4 py-2 rounded-xl transition-colors border border-[#3A302A]"
        >
          <ArrowLeft className="w-4 h-4" /> Kembali
        </button>
        <h1 className="text-xl font-bold text-[#F5EFEA]">Pusat Bantuan</h1>
      </div>

      {/* Batas aplikasi — ditulis jelas di dalam fitur */}
      <div className="bg-[#221B17] border border-[#E68A3E]/40 rounded-3xl p-6 mb-8 shadow-xl flex items-start gap-4">
        <HeartHandshake className="w-8 h-8 text-[#E68A3E] shrink-0 mt-0.5" />
        <div>
          <h2 className="text-base font-bold text-[#F5EFEA] mb-1">
            Aplikasi ini menemani, bukan menggantikan
          </h2>
          <p className="text-sm text-[#9E9289] leading-relaxed">
            Differently adalah pendamping edukasi umum untuk fokus dan emosi.
            Aplikasi ini <strong className="text-[#F5EFEA]">tidak mendiagnosis ADHD</strong>,{' '}
            <strong className="text-[#F5EFEA]">bukan pengganti terapis</strong>, dan{' '}
            <strong className="text-[#F5EFEA]">bukan pengganti obat atau anjuran dokter</strong>.
            Bila kamu butuh penilaian atau penanganan, yang berhak menentukannya
            adalah profesional kesehatan — halaman ini menjelaskan kapan dan bagaimana
            mencarinya.
          </p>
        </div>
      </div>

      {/* Kapan ke profesional */}
      <div className="bg-[#261F1B] border border-[#3A302A] rounded-3xl p-6 sm:p-8 shadow-xl mb-8">
        <h2 className="text-base font-bold text-[#F5EFEA] mb-2 flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-[#E68A3E]" /> Kapan sebaiknya ke profesional?
        </h2>
        <p className="text-xs text-[#9E9289] mb-5">
          Ini tanda-tanda umum, bukan daftar diagnosis. Bila satu atau beberapa
          di antaranya terasa akrab dan sudah lama, pertimbangkan langkah di bawah.
        </p>
        <ul className="space-y-3">
          {signs.map((s, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-[#F5EFEA]">
              <span className="w-6 h-6 rounded-full bg-[#E68A3E]/20 text-[#E68A3E] flex items-center justify-center text-xs font-bold shrink-0">
                {i + 1}
              </span>
              <span className="leading-relaxed">{s}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Cara mencari bantuan */}
      <div className="bg-[#261F1B] border border-[#3A302A] rounded-3xl p-6 sm:p-8 shadow-xl mb-8">
        <h2 className="text-base font-bold text-[#F5EFEA] mb-5 flex items-center gap-2">
          <PhoneCall className="w-5 h-5 text-[#E68A3E]" /> Bagaimana cara mencari bantuan?
        </h2>
        <div className="space-y-4">
          {steps.map((st, i) => (
            <div key={i} className="bg-[#1A1512] border border-[#3A302A] rounded-2xl p-4">
              <h3 className="text-sm font-bold text-[#F5EFEA] mb-1">
                {i + 1}. {st.title}
              </h3>
              <p className="text-xs text-[#9E9289] leading-relaxed">{st.body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Panduan Jeda 90 Detik */}
      <div className="bg-[#261F1B] border border-[#3A302A] rounded-3xl p-6 sm:p-8 shadow-xl">
        <button
          onClick={() => setPauseOpen(!pauseOpen)}
          className="w-full flex items-center justify-between text-left"
        >
          <span className="text-base font-bold text-[#F5EFEA] flex items-center gap-2">
            <Clock className="w-5 h-5 text-[#E68A3E]" /> Saat emosi memuncak: Jeda 90 Detik
          </span>
          <span className="text-xs text-[#E68A3E] font-medium">{pauseOpen ? 'Tutup ▲' : 'Buka ▼'}</span>
        </button>
        <p className="text-xs text-[#9E9289] mt-2 leading-relaxed">
          Panduan umum untuk menenangkan diri sesaat — bukan terapi dan bukan
          pengganti bantuan profesional.
        </p>
        {pauseOpen && (
          <div className="mt-5 space-y-3">
            {pauseSteps.map((p, i) => (
              <div key={i} className="flex items-start gap-3 bg-[#1A1512] border border-[#3A302A] rounded-2xl p-4">
                <span className="text-xs font-mono text-[#E68A3E] font-bold shrink-0 pt-0.5 w-20">
                  {p.time}
                </span>
                <p className="text-sm text-[#F5EFEA] leading-relaxed">{p.text}</p>
              </div>
            ))}
            <p className="text-xs text-[#9E9289] leading-relaxed flex items-start gap-2 pt-1">
              <BookOpen className="w-4 h-4 text-[#E68A3E] shrink-0 mt-0.5" />
              Bila emosi sering tidak terkendali walau sudah mencoba jeda seperti ini,
              itu salah satu tanda untuk bicara dengan profesional — lihat bagian
              "Kapan sebaiknya ke profesional?" di atas.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
