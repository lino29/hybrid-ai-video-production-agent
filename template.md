# Contoh Panel Surya

Salin assets/panel-surya ke folder kerja baru. Gunakan Node.js 22 atau lebih baru, npm, akses ke dependensi dan peramban yang didukung Remotion. Contoh memakai proyeksi Three.js dan Canvas untuk 1280 × 720, 30 fps dan 60 detik. Tidak ada audio pribadi dalam paket.

Di folder salinan jalankan `npm ci`, `npm test` dan `npm run profil`. Perintah terakhir memperkirakan jumlah pekerja dari CPU, memori bebas dan batas cgroup v2 yang terbaca. Batas maksimum empat. Atur RENDER_WORKERS=2 untuk batas dua, atau satu bila memori sempit. Tentukan REMOTION_BROWSER jika harus memakai peramban lokal tertentu.

- `npm run foto -- 1020` untuk memeriksa detik ke-34. Pilih indeks 0–1799.
- `npm start` untuk Studio. Audio awal nonaktif.
- `npm run preview` menghasilkan cuplikan 30–35 detik tanpa suara. `npm run preview -- --audio` memakai suara lokal.
- Untuk suara gunakan public/narasi.wav 60 detik sesuai src/narasi.json. Dengarkan dan selaraskan sebelum ekspor. Gunakan ffprobe. Jalankan `npm run takarir` untuk SRT.
- Sebelum final lakukan pemeriksaan dan lengkapi bukti sesuai kontrol.md. Gunakan Node 22.12+ untuk membaca modul JSON. Contoh menyertakan 17 bagian dan waktu pemicu contoh yang perlu diperiksa ulang dengan rekaman aktual.
- Setelah lulus, `npm run render` mengekspor out/final-audio.mp4 dengan H.264 CRF 16 dan audio. Hasil lama dilindungi. Pindahkan hasil sebelumnya sebelum merender ulang.

Perubahan durasi atau rasio memerlukan penataan ulang. Sesuaikan src/index.jsx (komposisi, judul, takarir dan progres), src/dunia.js (proyeksi, pembingkaian dan objek), src/kamera.json, src/narasi.json, src/aksi.json serta batas waktu dalam periksa.mjs dan render.mjs. Untuk format vertikal periksa setiap sasaran kamera dan lebar takarir. Jangan sekadar meregangkan gambar. Contoh ini tidak menyintesis narasi.
