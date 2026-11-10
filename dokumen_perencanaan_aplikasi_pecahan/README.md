# Aplikasi Pembelajaran Operasi Hitung Pecahan

Dokumen perencanaan awal untuk aplikasi web pembelajaran Operasi Hitung Pecahan kelas VIII SMP. Aplikasi dirancang responsif dan mengutamakan penggunaan melalui smartphone Android.

## Dokumen
1. `prd.md` — kebutuhan produk, tujuan, pengguna, ruang lingkup, dan kriteria keberhasilan.
2. `desain.md` — prinsip UI/UX, halaman, komponen, dan aksesibilitas.
3. `user-flow.md` — alur penggunaan aplikasi.
4. `arsitektur.md` — rancangan teknis aplikasi.
5. `cloud.md` — opsi hosting, deployment, domain, dan keamanan.
6. `data-model.md` — rancangan struktur data.
7. `konten-pembelajaran.md` — struktur materi dan aturan matematika.
8. `analisis-wawancara.md` — ringkasan temuan dan keterkaitannya dengan fitur.
9. `testing.md` — strategi pengujian fungsional, matematika, dan perangkat.
10. `roadmap.md` — urutan pengerjaan dari persiapan sampai rilis.

## Status dan batasan
Dokumen ini adalah rancangan awal berdasarkan satu wawancara siswa (kode S01). Temuan tidak dapat dianggap mewakili semua siswa SMP. Validasi materi perlu dilakukan oleh dosen/guru matematika sebelum aplikasi digunakan sebagai sumber belajar.

## Keputusan awal yang disarankan
- Bentuk: Progressive Web App (PWA), bukan APK native pada tahap pertama.
- Frontend: React + Vite + TypeScript.
- Styling: CSS responsif atau Tailwind CSS.
- Backend: belum wajib untuk MVP; materi dan bank soal dapat disimpan sebagai data lokal.
- Penyimpanan progres: `localStorage` pada versi awal.
- Deployment: layanan hosting frontend statis seperti Vercel atau Netlify.
- Fokus MVP: materi, contoh langkah demi langkah, latihan, petunjuk bertahap, umpan balik, dan kuis.

## Cara menggunakan
Baca `prd.md` dan `analisis-wawancara.md` terlebih dahulu. Setelah kebutuhan disepakati, lanjutkan ke `desain.md`, kemudian `arsitektur.md` dan `cloud.md`. Coding dimulai setelah keputusan pada dokumen-dokumen tersebut ditinjau.
