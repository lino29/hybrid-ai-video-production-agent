# Panduan uji untuk guru dan agen

## Unduh dan aktifkan di Muse

> Unduh https://raw.githubusercontent.com/lino29/hybrid-ai-video-production-agent/main/latest.json lalu ambil ZIP dari download_url pada manifes tersebut. Pastikan alamat paket berada di https://raw.githubusercontent.com/lino29/hybrid-ai-video-production-agent/main/ dan SHA-256 arsip cocok dengan sha256. Ekstrak ke folder versi baru. Cocokkan VERSION dengan version pada manifes. Baca SKILL.md dan references/kontrol.md lalu aktifkan hanya versi ini di Muse. Simpan versi lama secara terpisah. Jalankan node --test assets/qa/uji.mjs dan python3 scripts/review.py tools dari folder skill. Laporkan versi aktif, hasil uji dan apakah instalasi tersimpan atau hanya berlaku untuk sesi ini. Jangan buat video dulu.

Agen dapat menggunakan [latest.zip](https://raw.githubusercontent.com/lino29/hybrid-ai-video-production-agent/main/latest.zip) jika tidak perlu memilih versi. Cocokkan dengan [latest.json](latest.json) sebelum mengekstrak di folder baru. Jika berbeda, gunakan URL versi dari manifes. Hentikan bila verifikasi masih gagal. Bila Muse tidak bisa menyimpan skill, gunakan folder tersebut untuk sesi aktif.

## Uji kontrol v2.1.0-beta.1

Gunakan Node.js 22.12+, Python 3.10+, FFmpeg dan ffprobe. Dari folder yang berisi SKILL.md jalankan perintah berikut.

```sh
node --test assets/qa/uji.mjs
node assets/qa/uji-bukti.mjs
python3 scripts/review.py tools
```

Harapkan 16 uji unit lulus dan 5 tahap bukti sintetis lulus. Jika menyiapkan video sendiri, ikuti [integrasi kontrol](kontrol.md). Uji bukti membuat klip sementara. Contoh panel surya memerlukan pemasangan dependensi sesuai [panduan](template.md).

## Uji naskah dan storyboard final

> Saya sudah memiliki naskah, audio dan storyboard final. Pertahankan kata, urutan adegan, aksi dan hasil yang wajib terlihat. Petakan waktu, kamera dan bukti tiap adegan. Laporkan konflik sebelum mengubah isi. Berhenti setelah rencana.

## Uji 1 · Menu dan storyboard

> Buat video 3D tentang cara kerja PLTA bagi kelas X SMK, 45 detik, tanpa musik. Tampilkan pilihan awal dan tunggu.

| Opsi | Piksel | Pemakaian |
|---|---|---|
| A | 1080 × 1920 | Vertikal |
| B | 1920 × 1080 | Kelas |
| C | 1080 × 1080 | Persegi |
| D | 1080 × 1350 | Potret |
| E | 1280 × 720 | Pratinjau horizontal |
| F | 3840 × 2160 | 4K |
| G | Pilihan pengguna | Tentukan lebar dan tinggi |

> Saya pilih E, 30 fps, 45 detik, narasi Indonesia dan takarir. Tanpa musik. Buat hanya storyboard yang mencakup objek, aksi, frasa dan waktu kamera mencapai sasaran. Tandai waktu perkiraan jika belum ada rekaman.

Periksa total 1.350 bingkai. Agen harus mempertahankan ukuran dan tidak menyamakan tanpa musik dengan tanpa narasi.

## Uji 2 · Contoh Remotion di Beta

> Salin assets/panel-surya ke direktori baru. Ikuti references/template.md. Periksa dependensi, jalankan uji waktu dan tampilkan pengaturan pekerja. Buat satu gambar di frame 1020. Jangan ekspor video penuh. Laporkan jika ada alat yang belum tersedia.

Hasil yang diharapkan berupa tampilan dekat lampu pada detik 34. Di VPS dua inti, batasi pekerja ke dua bila diperlukan. Jangan mengubah gerak kamera untuk mengatasi masalah beban server.

## Uji 3 · Perbaikan PLTA dari tangkapan layar

Gunakan video 60 detik yang sudah dibuat dan gambar masalah. Untuk revisi nyata, buka sesi tempat agen memiliki sumber PLTA.

> Cocokkan gambar rumah dengan adegan detik 41–53. Periksa atap, garis sambungan gantungan ke bohlam, dan perubahan cahaya tepat saat narator menyebut lampu. Pertahankan bagian lain, rekaman dan format. Gunakan pemeriksaan visual Beta. Serahkan perbandingan sebelum dan sesudah pada waktu yang sama serta cuplikan bersuara. Berhenti sebelum ekspor penuh. Jika sumber tidak ada, berikan diagnosis saja.

Atap harus menutup dinding saat kamera bergerak, gantungan tersambung dan nyala lampu terbaca tanpa label. Periksa juga rumah pada pembukaan dan penutup. Jangan tandai lulus jika bukti visual belum tersedia.

## Alat pemeriksaan Beta

Dari folder yang berisi SKILL.md, gunakan jalur sebenarnya untuk laporan dan video. Salin assets/tinjauan.json ke laporan.json di area kerja dan isi berdasarkan pemeriksaan nyata.

```sh
python3 scripts/review.py tools
python3 scripts/review.py frames 30 60 44.5 46.5 48.5
python3 scripts/review.py check laporan.json
python3 scripts/check_video.py Plta.mp4 --width 1280 --height 720 --seconds 60 --fps 30
```

Kode keluar 0 berarti pemeriksaan terkait berhasil. Nilai 1 menandakan temuan dan 2 menandakan kendala eksekusi atau argumen. Catat hasil visual secara terpisah. Jika ada kesalahan, tulis versi, lingkungan, langkah, detik, harapan, hasil dan bukti yang aman dibagikan.

## Berpindah versi

Simpan proyek di luar folder skill. Untuk perbandingan ambil arsip terdahulu dari [halaman utama](README.md), ekstrak ke folder baru, lalu aktifkan hanya satu versi per sesi. Samakan prompt, rekaman, durasi, ukuran dan fps.
