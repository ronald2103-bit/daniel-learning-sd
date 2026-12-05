# Daniel – Learning to be Smart & Faithful

Aplikasi belajar anak SD Kristen (Kelas 1–6): Saat Teduh, materi bertahap, kuis, persiapan TKA Kelas 6, simulasi tryout, jurnal doa, dan rekap untuk orang tua/guru.
Satu file `index.html`, tanpa framework dan tanpa dependensi eksternal. Data anak tersimpan di perangkat masing-masing (localStorage).

## Isi folder

| Path | Fungsi |
|---|---|
| `www/index.html` | Aplikasi lengkap |
| `www/manifest.webmanifest`, `www/sw.js`, `www/icons/` | Agar bisa di-install dari browser (PWA) dan dibuka offline |
| `www/.htaccess` | Pengamanan folder di hosting (tanpa daftar file, PHP diblokir) |
| `package.json`, `capacitor.config.json` | Konfigurasi aplikasi Android (Capacitor) |
| `.github/workflows/android.yml` | GitHub membuat file APK otomatis |
| `.github/workflows/deploy-hosting.yml` | GitHub mengunggah `www/` ke hosting lewat FTP (opsional) |

## 1. Versi web: gpib-eirene.org/daniel-learning-sd

**Cara manual (cPanel):** buka File Manager, masuk ke `public_html`, buat folder `daniel-learning-sd`, lalu unggah seluruh isi folder `www/` (termasuk `.htaccess` dan folder `icons`). Buka `https://gpib-eirene.org/daniel-learning-sd/`.
WordPress tidak terganggu karena folder yang benar-benar ada akan dilayani langsung oleh server.

**Cara otomatis (GitHub → FTP):** di repo GitHub buka *Settings → Secrets and variables → Actions*, lalu isi:
`FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD` (sebaiknya akun FTP khusus yang hanya bisa mengakses folder ini), dan opsional `FTP_DIR` (bawaan `/public_html/daniel-learning-sd/`).
Setiap perubahan di `www/` akan terunggah otomatis.

Setelah mengubah `index.html`, naikkan `VERSION` di `www/sw.js` (misalnya `daniel-v2`) agar perangkat pengguna mengambil versi terbaru.

## 2. Aplikasi Android

Setiap *push* ke branch `main`, GitHub Actions membuat APK. Unduh di tab **Actions → Build APK Android → (proses terbaru) → Artifacts → daniel-sd-apk**, lalu pasang di HP (izinkan "instal dari sumber tidak dikenal").

- ID aplikasi: `org.gpibeirene.daniel`, nama: **Daniel SD**.
- Di Android, fitur "Bacakan" memakai mesin TTS bawaan HP (Google) dengan bahasa `id-ID`. Suara Microsoft Ardi/Gadis hanya ada di Windows/Edge, jadi di HP otomatis memakai suara Indonesia yang tersedia.
- Di Android, tombol "Ekspor TXT" membuka menu Bagikan (WhatsApp, Drive, dll.).
- APK ini versi *debug*, cocok untuk dibagikan langsung ke jemaat. Untuk Google Play diperlukan file AAB yang ditandatangani (keystore) dan akun Google Play Console.

Build di komputer sendiri (perlu Node.js dan Android Studio):
```
npm install
npx cap add android
npx cap sync android
npx cap open android
```

## Menambah materi atau soal

Di `www/index.html`, cari `M(kelas,'Mapel', ...)`. Satu baris = satu kartu atau satu soal:
```
Judul | Penjelasan | Contoh sehari-hari | Poin penting
PG | soal | pilihan ; pilihan ; pilihan | jawaban | pembahasan | petunjuk
BS | pernyataan | Benar | pembahasan | petunjuk
IS | soal | jawaban ; jawaban lain yang diterima | pembahasan | petunjuk
```
Jangan memakai tanda `|` atau `;` di dalam teks. Petunjuk 2 dan 3 dibuat otomatis.
