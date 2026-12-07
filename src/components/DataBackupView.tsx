import React, { useState, useRef } from 'react';
import { ArrowLeft, Download, Upload, ShieldAlert, CheckCircle } from 'lucide-react';
import { showToast } from './Toast';

interface DataBackupViewProps {
  onBack: () => void;
}

// Ekspor & Cadangan Data — pengganti sementara sebelum sinkronisasi
// sungguhan. Data hanya di localStorage dan hilang bila peramban di-reset;
// pengguna bisa mengekspor dan mengimpor kembali datanya.
// Keamanan impor: format divalidasi dulu; penimpaan butuh konfirmasi dua
// langkah di layar (bukan alert); impor yang salah tidak menimpa apa pun.
const BACKUP_PREFIX = 'differently_';

export const DataBackupView: React.FC<DataBackupViewProps> = ({ onBack }) => {
  const [pendingImport, setPendingImport] = useState<Record<string, unknown> | null>(null);
  const [pendingCount, setPendingCount] = useState(0);
  const fileRef = useRef<HTMLInputElement>(null);

  const collectData = (): Record<string, unknown> => {
    const out: Record<string, unknown> = {};
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith(BACKUP_PREFIX)) {
        try {
          out[key] = JSON.parse(localStorage.getItem(key) || 'null');
        } catch {
          out[key] = localStorage.getItem(key);
        }
      }
    }
    return out;
  };

  const handleExport = () => {
    const data = collectData();
    const blob = new Blob([JSON.stringify({ app: 'Differently', version: 1, exportedAt: new Date().toISOString(), data }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const today = new Date();
    const stamp = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    a.href = url;
    a.download = `differently-backup-${stamp}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Cadangan diekspor: ${Object.keys(data).length} kelompok data. Simpan berkasnya baik-baik.`);
  };

  const handleFilePicked = async (file: File | undefined) => {
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text()) as unknown;
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        throw new Error('format');
      }
      const data = (parsed as Record<string, unknown>).data;
      if (!data || typeof data !== 'object' || Array.isArray(data)) {
        throw new Error('format');
      }
      const entries = Object.entries(data as Record<string, unknown>);
      // Validasi: semua kunci harus milik Differently, nilai harus JSON-valid.
      for (const [k, v] of entries) {
        if (!k.startsWith(BACKUP_PREFIX)) throw new Error('kunci');
        JSON.stringify(v);
      }
      if (entries.length === 0) throw new Error('kosong');
      setPendingImport(data as Record<string, unknown>);
      setPendingCount(entries.length);
    } catch {
      showToast('Berkas cadangan tidak valid — tidak ada data yang diubah. Pakai berkas hasil ekspor dari aplikasi ini.');
      setPendingImport(null);
    }
  };

  const confirmImport = () => {
    if (!pendingImport) return;
    try {
      for (const [k, v] of Object.entries(pendingImport)) {
        localStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v));
      }
      showToast(`Berhasil mengimpor ${pendingCount} kelompok data. Memuat ulang aplikasi…`);
      setPendingImport(null);
      setTimeout(() => window.location.reload(), 900);
    } catch {
      showToast('Gagal mengimpor — penyimpanan peramban tidak bisa ditulis.');
    }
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
        <h1 className="text-xl font-bold text-[#F5EFEA]">Ekspor & Cadangan Data</h1>
      </div>

      <p className="text-xs text-[#9E9289] leading-relaxed mb-6 bg-[#221B17] border border-[#3A302A] rounded-2xl p-4">
        Datamu milikmu. Semua data Differently tersimpan di peramban ini saja dan
        hilang bila peramban di-reset — jadi eksporlah berkas cadangan secara
        berkala dan simpan di tempat yang aman. Ini pengganti sementara sebelum
        ada sinkronisasi sungguhan.
      </p>

      {/* Ekspor */}
      <div className="bg-[#261F1B] border border-[#3A302A] rounded-3xl p-6 sm:p-8 shadow-xl mb-8">
        <h2 className="text-base font-bold text-[#F5EFEA] mb-2 flex items-center gap-2">
          <Download className="w-5 h-5 text-[#E68A3E]" /> Ekspor cadangan
        </h2>
        <p className="text-xs text-[#9E9289] leading-relaxed mb-5">
          Mengunduh satu berkas JSON berisi seluruh data Differently di peramban ini
          (tugas, rutinitas, tracker, catatan, artikel, pesan, proyek, stiker, jurnal emosi, dan pengaturan).
        </p>
        <button
          onClick={handleExport}
          className="px-6 py-3.5 bg-gradient-to-r from-[#E68A3E] to-[#C26820] text-white text-sm font-semibold rounded-2xl shadow-lg"
        >
          Unduh Berkas Cadangan (.json)
        </button>
      </div>

      {/* Impor */}
      <div className="bg-[#261F1B] border border-[#3A302A] rounded-3xl p-6 sm:p-8 shadow-xl">
        <h2 className="text-base font-bold text-[#F5EFEA] mb-2 flex items-center gap-2">
          <Upload className="w-5 h-5 text-[#E68A3E]" /> Impor cadangan
        </h2>
        <p className="text-xs text-[#9E9289] leading-relaxed mb-5">
          Memulihkan data dari berkas cadangan hasil ekspor aplikasi ini.
          Berkas diperiksa dulu formatnya — bila tidak valid, tidak ada data yang diubah.
        </p>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          className="hidden"
          onChange={(e) => {
            void handleFilePicked(e.target.files?.[0]);
            e.target.value = '';
          }}
        />
        {!pendingImport ? (
          <button
            onClick={() => fileRef.current?.click()}
            className="px-6 py-3.5 bg-[#1A1512] hover:bg-[#342C27] border border-[#3A302A] text-[#F5EFEA] text-sm font-semibold rounded-2xl"
          >
            Pilih Berkas Cadangan…
          </button>
        ) : (
          <div className="bg-[#1A1512] border border-amber-500/50 rounded-2xl p-5">
            <p className="text-sm text-[#F5EFEA] font-semibold mb-1 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-amber-400" /> Konfirmasi impor
            </p>
            <p className="text-xs text-[#9E9289] leading-relaxed mb-4">
              Berkas valid: {pendingCount} kelompok data. Mengimpor akan{' '}
              <strong className="text-[#F5EFEA]">menimpa data Differently yang ada di peramban ini</strong>{' '}
              dengan isi berkas. Pastikan ini berkas cadanganmu yang benar.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={confirmImport}
                className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-xl flex items-center gap-2"
              >
                <CheckCircle className="w-4 h-4" /> Ya, timpa dan pulihkan
              </button>
              <button
                onClick={() => setPendingImport(null)}
                className="px-5 py-2.5 bg-[#261F1B] border border-[#3A302A] text-[#9E9289] hover:text-[#F5EFEA] text-xs font-semibold rounded-xl"
              >
                Batalkan — jangan ubah apa pun
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
