# Desain UI/UX
## Aplikasi Pembelajaran Operasi Hitung Pecahan

## 1. Prinsip desain
- Mobile-first: rancangan utama untuk layar Android.
- Sederhana: hindari warna, animasi, dan dekorasi yang tidak membantu belajar.
- Bertahap: satu langkah penyelesaian ditampilkan pada satu waktu.
- Konsisten: pola tombol, navigasi, dan judul seragam.
- Ramah belajar: kesalahan diperlakukan sebagai kesempatan memahami konsep.

## 2. Struktur navigasi
Navigasi utama:
- Beranda
- Materi
- Contoh
- Latihan
- Kuis
- Progres

Pada layar ponsel, gunakan bottom navigation untuk menu yang paling sering dipakai atau kartu menu pada beranda. Jangan menjejalkan semua menu jika ruang terbatas.

## 3. Daftar halaman
### Beranda
- Judul dan pengantar singkat.
- Tombol “Mulai Belajar”.
- Kartu empat operasi: tambah, kurang, kali, bagi.
- Akses cepat ke latihan dan progres.

### Daftar Materi
- Daftar topik berurutan.
- Penanda materi yang sudah dibuka/diselesaikan.
- Rekomendasi urutan belajar dari prasyarat ke operasi.

### Detail Materi
- Tujuan belajar.
- Konsep inti dengan bahasa sederhana.
- Rumus/aturan.
- Contoh visual seperlunya.
- Tombol “Lihat Contoh” dan “Coba Latihan”.

### Contoh Soal
- Soal ditampilkan jelas.
- Tombol untuk membuka langkah berikutnya.
- Setiap langkah disertai alasan singkat.
- Jawaban akhir dan pemeriksaan kesetaraan pecahan.

### Latihan
- Satu soal per layar.
- Input jawaban yang ramah ponsel.
- Tombol “Periksa Jawaban”.
- Tombol “Petunjuk” dan “Lihat Pembahasan”.
- Umpan balik menyebut konsep yang perlu diperiksa.

### Kuis
- Beberapa soal dalam satu sesi.
- Indikator nomor soal.
- Ringkasan skor dan pembahasan setelah selesai.

### Progres
- Topik yang sudah dipelajari.
- Jumlah latihan yang dicoba.
- Riwayat skor lokal (jika penyimpanan diaktifkan).
- Hindari label yang mempermalukan siswa.

## 4. Komponen antarmuka
- `OperationCard`
- `TopicCard`
- `FractionDisplay`
- `StepByStepSolution`
- `HintPanel`
- `AnswerInput`
- `FeedbackMessage`
- `ProgressIndicator`
- `QuizQuestion`

## 5. Aturan visual
- Gunakan maksimal 2–3 warna utama dengan kontras memadai.
- Teks isi minimal sekitar 16 px.
- Tombol utama memiliki tinggi sentuh sekitar 44–48 px.
- Pecahan ditampilkan dengan pembilang di atas penyebut bila memungkinkan.
- Hindari menyampaikan informasi hanya melalui warna; sertakan teks atau ikon.
- Animasi hanya jika membantu menunjukkan proses, dan harus dapat diabaikan.

## 6. Responsif Android
- Target awal lebar 360–430 px.
- Satu kolom untuk konten utama.
- Tombol utama lebar penuh pada layar sempit.
- Tidak ada elemen penting yang memerlukan hover.
- Input numerik tidak boleh tertutup keyboard.
- Pastikan pembahasan pecahan tetap terbaca tanpa zoom.

## 7. Aksesibilitas
- Gunakan heading berurutan.
- Label setiap input.
- Fokus keyboard terlihat.
- Ikon penting disertai teks.
- Kontras teks dan latar diperiksa.
- Pesan validasi dibaca dengan jelas dan tidak hanya mengandalkan warna.
