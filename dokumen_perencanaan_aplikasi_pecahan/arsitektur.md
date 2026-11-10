# Arsitektur Teknis

## 1. Rekomendasi tahap awal
Bangun sebagai **Progressive Web App (PWA)**. PWA dapat dibuka melalui browser Android dan, setelah konfigurasi yang sesuai, dapat ditambahkan ke layar utama. Ini lebih sederhana daripada membuat aplikasi Android native pada tahap pertama.

## 2. Stack yang disarankan
- Frontend: React + Vite + TypeScript.
- Styling: CSS Modules atau Tailwind CSS.
- Routing: React Router.
- Validasi data: Zod (opsional).
- Pengujian: Vitest dan React Testing Library.
- E2E: Playwright (tahap lanjutan).
- Penyimpanan MVP: localStorage.
- Backend: belum diperlukan untuk materi statis dan progres lokal.

## 3. Struktur folder usulan
```text
pecahan-app/
├── public/
│   ├── icons/
│   └── manifest.webmanifest
├── src/
│   ├── app/
│   ├── components/
│   │   ├── common/
│   │   ├── fraction/
│   │   └── learning/
│   ├── pages/
│   ├── data/
│   │   ├── topics.ts
│   │   └── questions.ts
│   ├── features/
│   │   ├── lessons/
│   │   ├── practice/
│   │   └── quiz/
│   ├── utils/
│   │   ├── fraction.ts
│   │   └── validation.ts
│   ├── styles/
│   └── main.tsx
├── tests/
├── prd.md
├── desain.md
└── README.md
```

## 4. Modul matematika
Buat fungsi terpisah untuk:
- Menyederhanakan pecahan.
- Menentukan FPB dan KPK.
- Menjumlahkan dan mengurangkan pecahan.
- Mengalikan dan membagi pecahan.
- Membandingkan dua pecahan secara rasional.
- Memeriksa kesetaraan jawaban.

Gunakan integer untuk pembilang dan penyebut pada operasi dasar agar menghindari kesalahan floating point. Tangani penyebut nol dan normalisasi tanda negatif.

## 5. Backend di masa depan
Backend baru diperlukan jika aplikasi membutuhkan:
- Akun siswa.
- Sinkronisasi progres antarperangkat.
- Dashboard guru.
- Pengelolaan bank soal dari admin.
- Analitik penggunaan yang memerlukan persetujuan dan perlindungan data.

Jika diperlukan, pertimbangkan Supabase atau Firebase setelah kebutuhan benar-benar jelas. Jangan menambahkan backend hanya karena aplikasi disebut “berbasis web”.

## 6. Prinsip keamanan
- Jangan menyimpan data pribadi yang tidak diperlukan.
- Validasi semua input.
- Jangan menaruh secret/API key di kode frontend.
- Gunakan HTTPS pada deployment.
- Jika kelak mengumpulkan data siswa, tentukan dasar persetujuan, tujuan, retensi, dan akses data terlebih dahulu.
