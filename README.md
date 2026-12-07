# Differently — Pendamping Fokus, Produktivitas & Emosional ADHD

Aplikasi produktivitas, fokus, edukasi, dan pendamping emosional yang hangat
dan ramah neurodivergent/ADHD (Bahasa Indonesia, mode gelap). React 19 +
Vite + TypeScript + Tailwind CSS 4.

## Fitur

- **Tugas (Prioritas)** — matriks Eisenhower 4 kuadran, tenggat, Pomodoro.
- **Timer Fokus** — Pomodoro fleksibel + ambient sound sintetis (Web Audio API).
- **Rutinitas** — harian/mingguan/bulanan (reset otomatis tiap hari untuk yang harian).
- **Tracker Harian** — air, makan, obat, camilan, kustom (reset tiap hari).
- **Brain Dump** — catatan bebas + pecah jadi tugas mikro (AI).
- **Roda Keputusan, Rasa Waktu, Pemanasan (Warm-up)** — labirin mini & teka-teki panah.
- **Kalender & Proyek** — kalender nyata + daftar tugas per tanggal.
- **Artikel Edukasi ADHD** — ringkasan edukasi + bionic reading + text-to-speech + bookmark.
- **Eksplorasi ADHD** — hasil live dari web/YouTube/Instagram via AI; bila AI belum aktif, tampil arsip ringkasan edukasi (berlabel offline).
- **Teman AI** — mode Tanya Ilmiah & Curhat (streaming SSE), pecah curhatan jadi tugas mikro.
- **Gamifikasi** — level + buku stiker.
- **ADHD Coaching** — halaman kontak Coach Rival.

## Menjalankan lokal

```bash
npm install
npm run dev      # server Express + Vite di http://localhost:3000
npm run build    # vite build + tsup server.ts -> dist/
npm run preview  # node dist/server.js
npm run lint     # tsc --noEmit
```

## Variabel lingkungan

| Variabel | Keterangan |
|---|---|
| `GEMINI_API_KEY` | Kunci Gemini untuk fitur AI (Teman AI, artikel AI, pecah tugas, eksplorasi live). Tanpa key, endpoint `/api/gemini/*` menjawab HTTP 503 yang jujur; semua fitur non-AI tetap berfungsi. |
| `PORT` | Port server lokal (default `3000`). |

Lihat `.env.example`.

## Deploy (Vercel)

- `vercel.json`: build `npx vite build`, output `dist`, rewrite `/api/*` ke
  `api/index.js` (Express serverless — port dari `server.ts`), SPA fallback
  ke `/index.html`.
- Pasang `GEMINI_API_KEY` di dashboard Vercel (Settings → Environment
  Variables) agar fitur AI hidup. Tanpa key, aplikasi tetap bisa dibuka dan
  semua fitur lokal (tugas, timer, tracker) berfungsi normal.

## Catatan kejujuran

- **Data hanya di `localStorage` peramban** — tidak ada akun/server sinkron;
  data hilang bila peramban di-reset dan tidak berpindah perangkat.
- **Artikel & ringkasan di aplikasi ini adalah ringkasan edukasi**, bukan
  kutipan artikel jurnal spesifik. Rujukan yang tercantum adalah bacaan
  lanjutan umum (nama jurnal), bukan judul paper terverifikasi.
- **Konten ADHD di sini edukasi umum, bukan diagnosis.** Yang butuh
  diagnosis atau penanganan klinis, silakan ke profesional kesehatan.
- **Klaim "Certified ADHD Coach"** di halaman Coaching belum terverifikasi
  independen — perlu konfirmasi pemilik.
