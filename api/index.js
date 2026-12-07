// Differently — API serverless untuk Vercel.
// Port dari server.ts (Express lokal): 4 endpoint Gemini yang sama.
// Dipakai lewat rewrite di vercel.json: /api/* -> /api/index.js, SPA fallback ke /index.html.
//
// PENTING: endpoint AI butuh env var GEMINI_API_KEY di dashboard Vercel
// (Settings -> Environment Variables). Tanpa key, endpoint menjawab 503 yang
// jujur; semua fitur non-AI (tugas, rutinitas, tracker, timer) tetap jalan
// karena datanya di localStorage peramban.

import express from 'express';
import { GoogleGenAI } from '@google/genai';

const app = express();
app.use(express.json({ limit: '10mb' }));

const apiKey = process.env.GEMINI_API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// Model diverifikasi masih tersedia (Des 2026). 'gemini-4-hydrogen' TIDAK
// ADA — jangan dimasukkan lagi (dulu selalu gagal di percobaan pertama).
const MODELS = ['gemini-3.1-flash-lite', 'gemini-3.5-flash-lite'];

function requireApiKey(res) {
  if (!apiKey) {
    res.status(503).json({
      error:
        'Fitur AI belum aktif: GEMINI_API_KEY belum diatur di server. Semua fitur non-AI tetap berfungsi.',
    });
    return false;
  }
  return true;
}

async function callGeminiStreamWithFallback(params) {
  let lastError;
  for (const model of MODELS) {
    try {
      return await ai.models.generateContentStream({ ...params, model });
    } catch (err) {
      lastError = err;
      console.warn(`Model ${model} failed with stream, trying fallback...`, err?.message || err);
    }
  }
  throw lastError;
}

async function callGeminiWithFallback(params) {
  let lastError;
  for (const model of MODELS) {
    try {
      return await ai.models.generateContent({ ...params, model });
    } catch (err) {
      lastError = err;
      console.warn(`Model ${model} failed, trying fallback...`, err?.message || err);
    }
  }
  throw lastError;
}

function quotaMessage(msg) {
  const isQuota =
    msg.includes('RESOURCE_EXHAUSTED') || msg.includes('429') || msg.includes('quota');
  return isQuota
    ? 'Batas kuota gratis harian Gemini API telah tercapai (RESOURCE_EXHAUSTED). Perbarui API key berbayar untuk menambah kuota.'
    : msg || 'Gagal menghubungi Gemini API';
}

app.post('/api/gemini/chat', async (req, res) => {
  if (!requireApiKey(res)) return;
  try {
    const { prompt, mode } = req.body;
    const systemInstruction =
      mode === 'scientific'
        ? `Anda adalah edukator neurosains dan psikologi ADHD yang akurat secara ilmiah, ramah, dan empatik. Berikan jawaban terstruktur dengan format: 1. Ringkasan Cepat (1-2 kalimat), 2. Penjelasan Ilmiah (bahasa sederhana, poin pendek), 3. Tips Praktis, dan 4. Kotak Referensi Jurnal (sumber kredibel seperti Journal of Attention Disorders, JAMA Psychiatry, DSM-5-TR, tahun, dan inti temuan). Jangan mengarang DOI atau tautan palsu.`
        : `Anda adalah pendengar yang hangat, tidak menghakimi, dan memahami dinamika emosional ADHD (overwhelm, RSD, rasa bersalah karena menunda, pikiran berisik). Validasi dulu perasaan pengguna sebelum memberi saran. Jangan langsung menggurui atau memberi daftar saran panjang. Gunakan paragraf pendek dan nada percakapan yang menenangkan. Tanyakan apakah pengguna ingin didengarkan atau ingin dibantu mengurai masalah perlahan.`;

    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    const streamResponse = await callGeminiStreamWithFallback({
      contents: prompt,
      config: {
        systemInstruction,
        temperature: mode === 'scientific' ? 0.3 : 0.7,
      },
    });

    for await (const chunk of streamResponse) {
      const textChunk = chunk.text || '';
      if (textChunk) {
        res.write(`data: ${JSON.stringify({ text: textChunk })}\n\n`);
      }
    }
    res.write('data: [DONE]\n\n');
    res.end();
  } catch (error) {
    console.error('Gemini chat streaming error:', error);
    const errMessage = quotaMessage(error?.message || '');
    if (!res.headersSent) {
      res.status(500).json({ error: errMessage });
    } else {
      res.write(`data: ${JSON.stringify({ error: errMessage })}\n\n`);
      res.end();
    }
  }
});

app.post('/api/gemini/article', async (req, res) => {
  if (!requireApiKey(res)) return;
  try {
    const { topic } = req.body;
    const prompt = topic
      ? `Buat artikel mendalam seputar ADHD tentang: ${topic}`
      : `Buat artikel harian baru seputar ADHD yang insightful dan actionable.`;

    const response = await callGeminiWithFallback({
      contents: prompt,
      config: {
        systemInstruction: `Anda adalah penulis ahli psikologi klinis dan ADHD. Buat artikel dalam Bahasa Indonesia dengan format JSON:
{
  "title": "Judul artikel yang menarik dan ramah ADHD",
  "category": "Fungsi Eksekutif / Regulasi Emosi / Manajemen Waktu / Neurosains / Strategi Harian",
  "readTime": "3 min read",
  "tldr": [
    "Poin inti 1",
    "Poin inti 2",
    "Poin inti 3"
  ],
  "content": "Isi artikel lengkap dengan paragraf-paragraf pendek yang ramah pembaca ADHD, penekanan teks, dan strategi praktis...",
  "journalReference": "Journal of Attention Disorders (2025) / DSM-5-TR / sumber kredibel terkait..."
}`,
        responseMimeType: 'application/json',
      },
    });

    const data = JSON.parse(response.text || '{}');
    res.json(data);
  } catch (error) {
    console.error('Article generation error:', error);
    res.status(500).json({ error: quotaMessage(error?.message || '') });
  }
});

app.post('/api/gemini/breakdown', async (req, res) => {
  if (!requireApiKey(res)) return;
  try {
    const { noteText } = req.body;
    const response = await callGeminiWithFallback({
      contents: `Pecah catatan atau curhatan berikut menjadi 1 hingga 3 tugas mikro (micro-tasks) yang sangat mudah dan konkret untuk seseorang dengan ADHD:\n\n"${noteText}"`,
      config: {
        systemInstruction: `Berikan respons dalam format JSON berupa array string tugas mikro yang singkat dan jelas dalam Bahasa Indonesia:
["Tugas mikro 1", "Tugas mikro 2"]`,
        responseMimeType: 'application/json',
      },
    });

    const tasks = JSON.parse(response.text || '[]');
    res.json({ tasks });
  } catch (error) {
    console.error('Breakdown error:', error);
    res.status(500).json({ error: quotaMessage(error?.message || '') });
  }
});

app.post('/api/gemini/explore-adhd', async (req, res) => {
  if (!requireApiKey(res)) return;
  try {
    const response = await callGeminiWithFallback({
      contents:
        'Cari dan berikan informasi real-time terkini mengenai ADHD dari Google Search, YouTube, dan Instagram dalam format JSON dengan struktur: {"googleArticles":[{"title":"Judul artikel","snippet":"Ringkasan singkat","source":"Nama sumber"}],"youtubeVideos":[{"title":"Judul video YouTube ADHD","channel":"Nama channel","description":"Deskripsi singkat"}],"instagramPosts":[{"topic":"Topik bahasan populer di IG","creator":"@nama_kreator","summary":"Poin edukasi"}]}',
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: 'application/json',
      },
    });

    const data = JSON.parse(response.text || '{}');
    res.json(data);
  } catch (error) {
    console.error('Explore ADHD error:', error);
    const msg = error?.message || '';
    const isQuota =
      msg.includes('RESOURCE_EXHAUSTED') || msg.includes('429') || msg.includes('quota');
    if (isQuota) {
      // Data cadangan berlabel fallback — hanya dipakai bila kuota habis.
      res.json({
        fallback: true,
        googleArticles: [
          { title: 'Understanding ADHD in Adults: Diagnosis and Management', snippet: 'Panduan lengkap mengenai bagaimana gejala ADHD bermanifestasi pada orang dewasa.', source: 'Harvard Health Publishing' },
          { title: 'Executive Functioning and ADHD: Strategies for Daily Life', snippet: 'Strategi berbasis bukti untuk mengatasi kesulitan perencanaan dan inisiasi tugas.', source: 'Journal of Attention Disorders' },
          { title: 'Time Blindness and Neurodivergence', snippet: "Menjelaskan fenomena 'Time Blindness' pada otak ADHD dan penggunaan visual timer.", source: 'CHADD Organization' },
        ],
        youtubeVideos: [
          { title: 'Why is it so hard to do things you want to do? (Task Paralysis)', channel: 'How to ADHD', description: 'Penjelasan mengapa otak ADHD mengalami kelumpuhan tugas.' },
          { title: 'Essential Ideas for Understanding ADHD', channel: 'Dr. Russell Barkley', description: 'Kuliah klinis penting dari pakar neurosains.' },
          { title: 'Kenapa Suka Menunda-nunda? Memahami Prokrastinasi & ADHD', channel: 'Satu Persen', description: 'Pembahasan psikologis manajemen waktu.' },
        ],
        instagramPosts: [
          { topic: "ADHD is not a lack of willpower, it's a regulation of dopamine.", creator: '@adhd_community', summary: 'Meluruskan stigma tentang kemalasan.' },
          { topic: 'Tips Mengatasi Overwhelm di Tempat Kerja', creator: '@dr.andreas.k', summary: 'Memecah pekerjaan besar menjadi bagian kecil.' },
          { topic: 'Dopamine Menu Ideas for Low-Energy Days', creator: '@differently', summary: 'Ide pemulihan energi mental.' },
        ],
      });
    } else {
      res.status(500).json({ error: msg || 'Gagal mengambil data eksplorasi ADHD' });
    }
  }
});

export default app;
