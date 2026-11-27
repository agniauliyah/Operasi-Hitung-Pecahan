# FracSmart AI server

1. Salin `.env.example` menjadi `.env`.
2. Isi `AI_API_KEY` secara lokal. Jangan commit `.env`.
3. `AI_BASE_URL` dan `AI_MODEL` dapat diubah lewat `.env`.
4. Jalankan `npm install`, lalu `npm start`.

Endpoint: `POST /api/ai`, menerima `{ "messages": [{ "role": "user", "content": "..." }] }` dan mengalirkan teks `text/plain`.

Untuk deployment, atur `VITE_AI_API_URL` di build frontend ke URL backend yang sudah dipublikasikan. Jangan menaruh API key pada variabel VITE_*.
