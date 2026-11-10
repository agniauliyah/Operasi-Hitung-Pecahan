# Product Requirements Document (PRD)
## Aplikasi Pembelajaran Operasi Hitung Pecahan

**Status:** Draft 0.1  
**Target pengguna:** Siswa SMP kelas VIII  
**Platform:** Web responsif, dioptimalkan untuk Android  
**Model pengembangan:** MVP bertahap

## 1. Latar belakang
Wawancara awal dengan seorang siswa SMP kelas VIII (kode S01) menunjukkan bahwa siswa lebih nyaman pada penjumlahan dan pengurangan pecahan, sedangkan perkalian dan pembagian dirasakan lebih sulit. Siswa juga menyampaikan kebutuhan akan contoh soal yang dijelaskan langkah demi langkah, latihan bertahap, petunjuk ketika mengalami kesulitan, serta umpan balik yang menunjukkan letak kesalahan.

Aplikasi dikembangkan sebagai media belajar tambahan dan bukan pengganti guru.

## 2. Masalah pengguna
- Siswa dapat mengingat sebagian konsep pecahan, tetapi masih perlu mengulang beberapa langkah.
- Perkalian dan pembagian pecahan membutuhkan penjelasan yang lebih perlahan.
- Siswa dapat memahami contoh dari guru, tetapi belum selalu yakin ketika mengerjakan sendiri.
- Soal gabungan beberapa operasi menuntut ketelitian dalam menentukan urutan pengerjaan.
- Materi yang terlalu panjang, padat, atau penuh dekorasi berpotensi mengganggu fokus.

## 3. Tujuan produk
1. Membantu siswa memahami kembali konsep operasi hitung pecahan.
2. Menyediakan contoh penyelesaian yang runtut dan mudah diikuti.
3. Memberikan latihan dari tingkat dasar menuju lebih menantang.
4. Memberi bantuan dan umpan balik yang menjelaskan proses, bukan hanya benar/salah.
5. Memungkinkan belajar mandiri melalui browser smartphone Android.

## 4. Sasaran dan bukan sasaran
### Sasaran MVP
- Siswa SMP kelas VIII.
- Penggunaan mandiri tanpa akun.
- Materi penjumlahan, pengurangan, perkalian, pembagian, dan operasi campuran pecahan.
- Tampilan mobile-first dan dapat dipasang ke layar utama jika PWA diaktifkan.

### Bukan sasaran MVP
- Kelas virtual atau konferensi video.
- Chatbot AI yang memberi jawaban bebas.
- Dashboard guru dan pengelolaan banyak kelas.
- Sinkronisasi akun lintas perangkat.
- Penilaian resmi atau klaim peningkatan hasil belajar sebelum diuji.

## 5. Persona awal
**Siswa S01 (persona sementara, bukan gambaran semua siswa):**
- Kelas VIII SMP.
- Lebih mudah memahami materi melalui penjelasan guru dan contoh.
- Merasa perlu bantuan lebih pada perkalian dan pembagian.
- Menyukai contoh sejenis sebelum mencoba latihan sendiri.
- Menginginkan tampilan sederhana, bahasa mudah, dan menu terpisah.

## 6. Kebutuhan fungsional
| ID | Kebutuhan | Prioritas |
|---|---|---|
| FR-01 | Pengguna dapat membuka halaman beranda dan memilih menu materi, contoh, latihan, atau kuis. | Must |
| FR-02 | Pengguna dapat membaca konsep dan aturan setiap operasi pecahan. | Must |
| FR-03 | Sistem menampilkan contoh soal dengan tahapan penyelesaian. | Must |
| FR-04 | Pengguna dapat mengerjakan latihan dan mengirim jawaban. | Must |
| FR-05 | Sistem memberi umpan balik yang menjelaskan letak kesalahan. | Must |
| FR-06 | Pengguna dapat meminta petunjuk bertahap tanpa langsung melihat jawaban akhir. | Must |
| FR-07 | Latihan tersedia dalam tingkat dasar, menengah, dan tantangan. | Should |
| FR-08 | Pengguna dapat mengikuti kuis dan melihat skor serta pembahasan. | Should |
| FR-09 | Sistem menyimpan progres dasar pada perangkat. | Should |
| FR-10 | Pengguna dapat mengulang materi atau latihan. | Should |

## 7. Kebutuhan nonfungsional
- Responsif mulai dari lebar layar 360 px.
- Tombol dan area sentuh nyaman digunakan dengan jari.
- Kontras teks memadai dan ukuran teks mudah dibaca.
- Navigasi konsisten dan tidak bergantung pada hover.
- Halaman inti ringan dan tidak memerlukan akun.
- Kesalahan input ditampilkan dengan bahasa yang ramah.
- Materi matematika harus dapat ditinjau dan diverifikasi.
- Tidak mengumpulkan nama, lokasi, atau data pribadi siswa pada MVP.

## 8. Ruang lingkup konten
1. Pengenalan pembilang dan penyebut.
2. Pecahan senilai dan penyederhanaan.
3. Penjumlahan pecahan berpenyebut sama dan berbeda.
4. Pengurangan pecahan berpenyebut sama dan berbeda.
5. Perkalian pecahan.
6. Pembagian pecahan.
7. Operasi campuran dan urutan operasi.
8. Latihan dan kuis.

## 9. Kriteria penerimaan MVP
- Pengguna dapat membuka semua menu utama melalui smartphone.
- Setiap operasi memiliki penjelasan, minimal dua contoh, dan latihan.
- Langkah penyelesaian pada contoh dapat dibaca dengan jelas.
- Jawaban benar dan salah menghasilkan umpan balik yang sesuai.
- Petunjuk muncul bertahap dan tidak langsung membocorkan hasil akhir.
- Tidak ada kesalahan hitung pada seluruh soal dan pembahasan yang telah diverifikasi.
- Layout tidak menyebabkan scroll horizontal pada ukuran layar ponsel umum.

## 10. Indikator evaluasi awal
- Persentase tugas navigasi yang dapat diselesaikan tanpa bantuan.
- Keberhasilan menyelesaikan latihan.
- Jenis kesalahan yang paling sering muncul.
- Penilaian kemudahan penggunaan dan kejelasan penjelasan.
- Catatan observasi saat uji coba.

Data satu informan hanya menjadi dasar kebutuhan awal. Evaluasi dengan beberapa siswa dan masukan guru diperlukan sebelum menyimpulkan efektivitas aplikasi.

## 11. Risiko dan mitigasi
- **Kesalahan konsep/perhitungan:** lakukan pemeriksaan matematis oleh guru/dosen dan pengujian otomatis.
- **Desain terlalu padat:** batasi satu gagasan utama per tampilan dan gunakan progressive disclosure.
- **Koneksi internet tidak stabil:** pertimbangkan PWA dan cache aset setelah MVP.
- **Generalisasi berlebihan dari wawancara:** lakukan uji kebutuhan tambahan kepada siswa lain.
