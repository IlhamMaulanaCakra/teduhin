# ✨ Teduhin — Ruang Aman & Sahabat Jiwa AI

**Teduhin** adalah aplikasi web pendamping kesehatan mental berbasis AI berbahasa Indonesia yang menghadirkan berbagai karakter chatbot dengan kepribadian berbeda, sistem paket langganan (*paywall*), batas kuota pesan & *Fair Usage Policy* (FUP), memori lintas sesi, serta direktori kontak darurat & kemitraan psikolog profesional.

> **⚠️ Disclaimer Penting:**  
> Teduhin dirancang murni sebagai **teman curhat dan pendamping refleksi berbasis AI**. Teduhin **BUKAN** psikolog klinis, psikiater, dokter, layanan diagnosis medis, maupun pengganti terapi profesional. Dalam kondisi darurat atau krisis, segera hubungi **SEJIWA 119 (Ekstensi 8)** atau tenaga profesional berlisensi terdekat.

---

## 🌟 Fitur Utama

### 1. 6 Sahabat AI dengan Kepribadian Berbeda
Setiap karakter memiliki gaya bicara, *system prompt*, dan balasan empatik offline yang disesuaikan dengan perannya:

| Karakter | Peran & Gaya Bicara | Paket Minimum |
| :--- | :--- | :--- |
| 🌸 **Nara** | Pendengar hangat, lembut, penuh validasi emosional | **Benih (Gratis)** |
| ☀️ **Bima** | Teman nongkrong santai, kasual, & humor ringan | **Benih (Gratis)** |
| 🧠 **Dr. Aruna** | Pelatih CBT (*Cognitive Reframing*) & pengurai *overthinking* | **Teduh Plus 🔒** |
| 🌙 **Senja** | Pemandu *mindfulness*, latihan napas, & *grounding* | **Teduh Plus 🔒** |
| 🧭 **Raka** | Mentor anti-burnout, *work boundaries*, & *imposter syndrome* | **Lentera Pro 🔒** |
| 🦉 **Kala** | Filsuf Stoik (*dikotomi kendali*) & refleksi makna hidup | **Lentera Pro 🔒** |

Karakter yang terkunci menampilkan halaman **Pratinjau & Paywall** sehingga pengguna dapat melihat contoh gaya bicara karakter sebelum melakukan *upgrade*.

### 2. Model Routing per Paket & FUP (Fair Usage Policy)
Teduhin memisahkan mesin AI dan kuota pesan berdasarkan tingkatan paket:

| Paket | Harga Bulanan | Model AI | Kuota Harian | FUP Bulanan | Fitur Tambahan |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Benih** | Gratis | `gemini-2.5-flash-lite` | 10 pesan/hari | 300 pesan/bln | Akses Nara & Bima |
| **Teduh Plus** | Rp 49.000/bln | `gemini-3.5-flash-lite` | 100 pesan/hari | 1.500 pesan/bln | + Dr. Aruna & Senja, Analisis Emosi SVM |
| **Lentera Pro** | Rp 119.000/bln | `gemini-3.5-flash-lite` | Unlimited harian | 2.000 pesan/bln | Semua 6 karakter, Ekspor Sesi (`.md`) |

- Tersedia opsi **Top-Up Kuota Pesan Instan** (`+25`, `+75`, `+200` pesan) yang tidak hangus harian.
- Dilengkapi **Panel Simulasi Pengujian** di halaman *Langganan & Kuota* untuk menguji kondisi kuota/FUP habis dan simulasi *checkout* secara instan.

### 3. Memori Lintas Sesi (*Cross-Session Memory*)
- Riwayat percakapan per karakter serta ringkasan emosi/topik dari sesi sebelumnya tersimpan secara lokal di browser (`localStorage`) dan diteruskan secara terukur ke konteks AI agar percakapan terasa berkesinambungan.
- Pengguna dapat menghapus seluruh memori & riwayat percakapan kapan saja melalui menu **Pengaturan & Privasi**.

### 4. Keamanan Krisis, Panduan & Kemitraan
- **Deteksi Krisis 24 Jam (Bebas Kuota):** Kata kunci indikasi krisis darurat selalu direspons dengan panduan keselamatan & rujukan **SEJIWA 119 Ext 8**, **Yayasan Pulih**, dan **Into The Light Indonesia** tanpa memotong kuota pesan.
- **Panduan & Disclaimer Otomatis:** Selalu muncul setiap kali pengguna membuka website untuk menegaskan peran chatbot sebagai teman curhat AI.
- **Halaman About & Kerja Sama:** Menyediakan kontak resmi, formulir pengajuan kerja sama untuk **instansi, lembaga, kampus, & komunitas**, serta pendaftaran **mitra psikolog bersertifikat (STR/SIPP/HIMPSI)** agar dapat tercantum di daftar Hotline Teduhin.

---

## 🛠️ Teknologi yang Digunakan

- **Frontend:** React 19, TypeScript, Vite 6, Tailwind CSS v4, Lucide Icons, `react-markdown` + `rehype-sanitize`
- **Backend / API:** Express.js (`server.ts`) & Vercel Serverless Function (`api/chat.ts`), Helmet, Express Rate Limit
- **AI & NLP:** Google GenAI SDK (`@google/genai`) + Local Indonesian SVM Emotion Classifier (`src/utils/svmClassifier.ts`) & Profanity Filter

---

## 🚀 Cara Menjalankan Secara Lokal

### 1. Prasyarat
- Node.js versi 20+ dan npm

### 2. Instalasi
```bash
git clone https://github.com/IlhamMaulanaCakra/teduhin.git
cd teduhin
npm install
```

### 3. Konfigurasi Environment
Salin file `.env.example` menjadi `.env`, lalu isi `GEMINI_API_KEY`:
```env
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL_FREE=gemini-2.5-flash-lite
GEMINI_MODEL_PLUS=gemini-3.5-flash-lite
GEMINI_MODEL_PRO=gemini-3.5-flash-lite
APP_URL=http://localhost:3000
```
> *Catatan: Jika `GEMINI_API_KEY` belum diisi, Teduhin tetap dapat dijalankan dalam mode respons cepat/offline empatik per karakter.*

### 4. Jalankan Server Pengembangan
```bash
npm run dev
```
Buka browser di `http://localhost:3000`.

### 5. Build Produksi
```bash
npm run lint
npm run build
npm start
```

---

## 📁 Struktur Proyek

```text
├── api/
│   └── chat.ts                        # Vercel serverless API endpoint (/api/chat)
├── server.ts                          # Express fullstack server + tier model routing
├── src/
│   ├── components/
│   │   ├── AboutView.tsx              # Halaman About, kontak, & kerja sama instansi/psikolog
│   │   ├── ChatWorkspace.tsx          # Ruang obrolan multi-karakter, SVM insights, & kuota
│   │   ├── CheckoutModal.tsx          # Simulasi pembayaran upgrade paket & top-up kuota
│   │   ├── GuidelinesDisclaimerModal.tsx # Modal Panduan & Disclaimer (auto-show saat buka web)
│   │   ├── HotlineView.tsx            # Direktori kontak darurat & layanan konseling Indonesia
│   │   ├── PersonaPaywallView.tsx     # Layar pratinjau & paywall untuk karakter terkunci
│   │   ├── PricingView.tsx            # Halaman paket langganan, FUP, & top-up kuota
│   │   ├── SettingsModal.tsx          # Tema, suara, filter kata kasar, & hapus memori
│   │   └── Sidebar.tsx                # Navigasi utama, meteran kuota/FUP, & daftar karakter
│   ├── data/
│   │   ├── personas.ts                # Definisi 6 kepribadian AI & system prompts
│   │   ├── tiers.ts                   # Konfigurasi paket Benih, Teduh Plus, Lentera Pro & FUP
│   │   ├── dataset.json               # Dataset bobot SVM klasifikasi emosi Bahasa Indonesia
│   │   └── responses.json             # Respons klasifikasi emosi lokal
│   └── utils/
│       ├── memoryManager.ts           # Penyimpanan riwayat & memori lintas sesi lokal
│       ├── SubscriptionContext.tsx    # State paket langganan, kuota harian, & FUP bulanan
│       ├── SettingsContext.tsx        # State tema & preferensi pengguna
│       ├── svmClassifier.ts           # Klasifikasi intent & emosi lokal (TF-IDF / SVM)
│       └── profanityFilter.ts         # Filter kata kasar Bahasa Indonesia
└── vercel.json                        # Konfigurasi routing deploy Vercel
```

---

## 🤝 Kemitraan & Kontak

Teduhin terbuka untuk kolaborasi dengan **kampus, perusahaan, lembaga sosial, komunitas kesehatan mental**, serta **psikolog klinis berlisensi (STR/SIPP/HIMPSI)** yang ingin bergabung ke dalam direktori hotline kami. Silakan akses menu **About & Kerja Sama** di dalam aplikasi atau hubungi `kemitraan@teduhin.id`.
