# Pengujian lokal

## Uji kontrol v2.1.0-beta.1

Gunakan Node.js 22.12+, Python 3.10+, FFmpeg dan ffprobe. Dari folder yang berisi SKILL.md jalankan perintah berikut.

```sh
node --test assets/qa/uji.mjs
node assets/qa/uji-bukti.mjs
python3 scripts/review.py tools
```

Harapkan 16 uji unit lulus dan 5 tahap bukti sintetis lulus. Jika menyiapkan video sendiri, ikuti [integrasi kontrol](../references/kontrol.md). Uji bukti membuat klip sementara. Contoh panel surya memerlukan pemasangan dependensi sesuai [panduan](../references/template.md).

## Alat pemeriksaan Beta

Dari folder yang berisi SKILL.md, gunakan jalur sebenarnya untuk laporan dan video. Salin assets/tinjauan.json ke laporan.json di area kerja dan isi berdasarkan pemeriksaan nyata.

```sh
python3 scripts/review.py tools
python3 scripts/review.py frames 30 60 44.5 46.5 48.5
python3 scripts/review.py check laporan.json
python3 scripts/check_video.py Plta.mp4 --width 1280 --height 720 --seconds 60 --fps 30
```

Kode keluar 0 berarti pemeriksaan terkait berhasil. Nilai 1 menandakan temuan dan 2 menandakan kendala eksekusi atau argumen. Catat hasil visual secara terpisah. Jika ada kesalahan, tulis versi, lingkungan, langkah, detik, harapan, hasil dan bukti yang aman dibagikan.

Catatan ringkas membantu peninjau. Untuk memeriksa bukti sebelum ekspor ikuti [kontrol per adegan](../references/kontrol.md). Untuk versi awal lihat [panduan arsip](Uji-v1.txt).
