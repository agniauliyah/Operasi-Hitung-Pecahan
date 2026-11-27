# FracSmart – paket build Android (belum dikompilasi)

1. Instal Node.js 22 atau lebih baru dan Android Studio dengan SDK/JDK yang kompatibel dengan Capacitor 8. Pastikan JAVA_HOME dan ANDROID_HOME sesuai instalasi.
2. Jalankan backend folder server pada layanan Node.js yang menyediakan HTTPS publik. Gunakan npm ci lalu npm start, dan atur AI_API_KEY, AI_BASE_URL, AI_MODEL melalui pengaturan rahasia layanan. File server/.env asli tetap disertakan untuk penggunaan pribadi, jangan unggah atau bagikan file tersebut. Disarankan rotasi key sebelum deployment.
3. Pastikan URL backend membuka respons status sukses pada GET /. Uji POST /api/ai sebelum build. Backend awalnya memakai penyedia API pihak ketiga, bukan Gemini langsung.
4. Di Windows klik BUILD-APK.bat, masukkan URL HTTPS backend (tanpa /api/ai). Script memasang dependensi, membangun frontend, membuat proyek Android, sinkronisasi dan membuat debug APK. Jika SDK yang diperlukan belum terpasang, buka folder fracsmart/android di Android Studio dan pasang SDK yang diminta.
5. Jika build sukses, FracSmart.apk muncul di folder utama. Salin ke HP Android dan instal dari sumber yang diizinkan. Uji navigasi, latihan dan Tanya AI. Internet diperlukan untuk AI.

Perubahan: perbaikan router Android, origin CORS Android, normalisasi URL AI, skrip build Windows. API key tetap di backend, tidak ditanamkan ke APK. Paket belum diuji kompilasi maupun koneksi API. Backend belum dihosting. Untuk distribusi publik perlu signing release, autentikasi dan pembatasan penggunaan backend yang memadai.
