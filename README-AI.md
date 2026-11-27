# FracSmart — fitur Tanya AI

## Konfigurasi API (server saja)
Di folder `server`, salin `.env.example` menjadi `.env`, lalu isi `AI_API_KEY` secara lokal.
`AI_BASE_URL` default `https://api.hcnsec.cn/v1` dan `AI_MODEL` default `DeepSeek-V4-Pro`.
File `.env` tidak boleh diunggah ke GitHub atau dibagikan.

## Menjalankan lokal
Pasang dependensi pada folder utama, `fracsmart`, dan `server` dengan `npm install` di masing-masing folder. Kemudian jalankan `npm run go` dari folder utama.

Frontend berjalan di Vite; backend berjalan di port 3001. Endpoint backend adalah `POST /api/ai`.

## Build
- Website: `npm run build` di `fracsmart` (hasil ke `docs` untuk GitHub Pages).
- Android: `npm run build:android` di `fracsmart`, lalu `npx cap sync android`.
