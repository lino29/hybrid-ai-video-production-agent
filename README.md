# Hybrid AI Video Production Agent

Buat dan uji video pembelajaran 3D dari topik, bahan ajar, narasi, storyboard atau proyek Remotion. **Versi uji terbaru · v2.1.0-beta.1**

[Unduh ZIP terbaru](https://raw.githubusercontent.com/lino29/hybrid-ai-video-production-agent/main/latest.zip) · [Paket khusus v2.1.0-beta.1](https://raw.githubusercontent.com/lino29/hybrid-ai-video-production-agent/main/hybrid-ai-video-production-agent-v2.1.0-beta.1.zip) · [Panduan pengujian](PANDUAN.md) · [Riwayat versi](CHANGELOG.md)

## Perintah untuk Muse

Salin perintah ini agar agen mengunduh paket langsung dari GitHub. Tautan manifes tetap sama ketika versi baru diterbitkan.

> Unduh https://raw.githubusercontent.com/lino29/hybrid-ai-video-production-agent/main/latest.json lalu ambil ZIP dari download_url pada manifes tersebut. Pastikan alamat paket berada di https://raw.githubusercontent.com/lino29/hybrid-ai-video-production-agent/main/ dan SHA-256 arsip cocok dengan sha256. Ekstrak ke folder versi baru. Cocokkan VERSION dengan version pada manifes. Baca SKILL.md dan references/kontrol.md lalu aktifkan hanya versi ini di Muse. Simpan versi lama secara terpisah. Jalankan node --test assets/qa/uji.mjs dan python3 scripts/review.py tools dari folder skill. Laporkan versi aktif, hasil uji dan apakah instalasi tersimpan atau hanya berlaku untuk sesi ini. Jangan buat video dulu.

Jika agen tidak dapat mengakses GitHub, unduh ZIP secara manual, lalu impor satu folder `hybrid-ai-video-production-agent` dari arsip. Tidak diperlukan akun GitHub untuk unduhan publik.

## Unduh dari terminal Linux

Gunakan direktori baru. Perintah ini mengambil versi tertentu untuk pengujian yang dapat diulang.

```sh
set -eu
curl -fL --retry 2 'https://raw.githubusercontent.com/lino29/hybrid-ai-video-production-agent/main/hybrid-ai-video-production-agent-v2.1.0-beta.1.zip' -o 'hybrid-ai-video-production-agent-v2.1.0-beta.1.zip'
echo 'e6a4bf699c6e4bb86fa78129327635724c6192e06cff2834fc7a6b464a521262  hybrid-ai-video-production-agent-v2.1.0-beta.1.zip' | sha256sum -c -
unzip -n 'hybrid-ai-video-production-agent-v2.1.0-beta.1.zip' -d 'uji-v2.1.0-beta.1'
cd uji-v2.1.0-beta.1/hybrid-ai-video-production-agent
cat VERSION
node --test assets/qa/uji.mjs
python3 scripts/review.py tools
```

Gunakan Node.js 22.12+ dan Python 3.10+. Jalankan `node assets/qa/uji-bukti.mjs` untuk memeriksa bukti sintetis dengan FFmpeg dan ffprobe. Pengujian ini membuat lalu menghapus klip uji sementara. Pembuatan video penuh memerlukan dependensi proyek, peramban dan peninjauan visual.

## Isi dan batasan

Paket ZIP berisi instruksi, skrip, pengujian dan kode proyek contoh panel surya. Pembaruan ini memeriksa waktu aksi, proyeksi sasaran, sambungan, keadaan antaradegan serta bukti sebelum ekspor. Agen perlu menghubungkan pemeriksaan ke fungsi gambar setiap proyek baru. Pemeriksaan makna visual dan ucapan tetap diperlukan.

- [Panduan kontrol per adegan](kontrol.md)
- [Contoh Remotion](template.md)
- [Pemeriksaan visual](pemeriksaan.md)
- [Manifes mesin](latest.json) dan [SHA-256](SHA256SUMS-v2.1.0-beta.1.txt)
- Arsip terdahulu [v2.0.0-beta.1](hybrid-ai-video-production-agent-v2.0.0-beta.1.zip) dan [v1.0.0](hybrid-ai-video-production-agent-v1.0.0.zip)

Simpan rekaman guru dan proyek produksi di luar repositori publik. Gunakan satu versi per sesi.
