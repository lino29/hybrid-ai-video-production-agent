# Hybrid AI Video Production Agent

Buat video penjelasan 3D untuk kelas. Mulai dari topik dan pilihan ukuran, cocokkan gerak kamera dengan narasi, lalu periksa pratinjau sebelum mengekspor. Paket mendukung agen yang bisa membaca instruksi Markdown. Pembuatan MP4 memerlukan perangkat produksi yang sesuai.

## Mulai dalam tiga langkah

1. Unduh [ZIP Beta untuk Muse](hybrid-ai-video-production-agent-v2.0.0-beta.1.zip) atau [ZIP versi awal](hybrid-ai-video-production-agent-v1.0.0.zip). Klik tombol Download raw file di halaman berkas. Untuk riwayat rilis, buka [Releases](https://github.com/lino29/hybrid-ai-video-production-agent/releases).
2. Impor ZIP ke agen atau unggah sebagai lampiran jika impor permanen tidak tersedia. Gunakan satu versi per sesi. Tempel perintah berikut.

> Baca SKILL.md dan berkas rujukannya dari paket yang saya kirim. Pasang sesuai kemampuan lingkungan atau gunakan untuk sesi ini. Jangan menimpa versi lama. Laporkan versi, cara pemanggilan, dan kemampuan yang berhasil diuji. Jangan membuat video dulu.

3. Uji menu dengan permintaan berikut.

> Siapkan video 3D cara kerja PLTA untuk kelas X SMK, 45 detik tanpa musik. Jalankan langkah pertama saja dan tunggu jawaban saya.

Agen seharusnya menampilkan pilihan A–G dan mempertahankan durasi. Lanjutkan dengan “Saya pilih B. Susun storyboard dengan narasi Indonesia, takarir, waktu tiba kamera dan target zoom. Berhenti sebelum render.”

## Panduan

- [Uji di Muse, revisi dari screenshot dan cara kembali ke versi awal](PANDUAN.md)
- [Perubahan dan batas setiap versi](CHANGELOG.md)
- [Contoh proyek Remotion dan persyaratan audio](template.md)
- [Langkah pemeriksaan visual](pemeriksaan.md)

Contoh panel surya tidak menyertakan rekaman pribadi. Proyek sumber PLTA tidak disertakan. Agen yang hanya dapat memproses teks bisa menyusun rencana. Hasil dari agen yang berbeda perlu diuji kembali.

## Uji lokal tanpa membuat video

Ekstrak [kode sumber Beta lengkap](source-v2.0.0-beta.1.zip) atau [kode sumber awal](source-v1.0.0.zip). Gunakan folder skills/hybrid-ai-video-production-agent dari satu versi per sesi. Di direktori utama kode sumber Beta gunakan Python 3.10+ dan Node.js 22+.

```sh
python3 tests/uji.py
```

Pada Windows gunakan `py -3 tests/uji.py`. Contoh Remotion memerlukan npm dan unduhan dependensi terpisah. Simpan proyek produksi di luar folder repositori agar berkas pribadi tidak ikut terunggah.
