# Cloud dan Deployment Plan

## 1. Tujuan
Menyediakan aplikasi web yang dapat diakses melalui tautan publik, berjalan baik di Android, dan mudah diperbarui selama pengembangan.

## 2. Arsitektur deployment MVP
Browser Android/Desktop → Hosting frontend statis (Vercel/Netlify) → File aplikasi dan data materi.

Untuk MVP tanpa akun, tidak perlu server database. Materi dan soal dapat dibundel bersama aplikasi.

## 3. Lingkungan
- Local: pengembangan pada komputer.
- Preview: tautan otomatis untuk memeriksa perubahan.
- Production: versi yang dibagikan kepada pengguna uji coba.

## 4. Pilihan hosting
**Vercel atau Netlify** dapat digunakan untuk frontend berbasis Vite. Pilih salah satu agar konfigurasi tidak bercabang. Hubungkan repository Git, atur build command dan output directory sesuai framework, lalu aktifkan HTTPS.

Konfigurasi umum Vite:
- Build command: `npm run build`
- Output directory: `dist`

Nilai tersebut perlu disesuaikan jika konfigurasi proyek berubah.

## 5. Domain
Pada tahap prototipe, gunakan subdomain bawaan hosting. Domain khusus belum wajib.

## 6. PWA
Tahap lanjutan setelah web stabil:
- Tambahkan web app manifest.
- Sediakan ikon aplikasi.
- Konfigurasikan service worker untuk cache aset inti.
- Uji instalasi/add to Home Screen pada Android.
- Pastikan pembaruan aplikasi tidak membuat cache lama bertahan tanpa kontrol.

## 7. Database dan backup
MVP: progres disimpan lokal di perangkat, sehingga tidak tersinkronisasi dan dapat hilang jika data browser dihapus. Beri penjelasan ini kepada pengguna.

Jika kelak memakai backend:
- Pisahkan development dan production.
- Aktifkan aturan akses paling minimal.
- Buat backup berkala.
- Jangan menyimpan identitas anak/siswa tanpa kebutuhan dan persetujuan yang sesuai.

## 8. Checklist sebelum rilis
- HTTPS aktif.
- Build production berhasil.
- Tidak ada error console kritis.
- Tampilan diuji pada Android.
- Navigasi dan tombol bekerja.
- Soal dan pembahasan diverifikasi.
- Kebijakan privasi ditambahkan jika ada pengumpulan data.
