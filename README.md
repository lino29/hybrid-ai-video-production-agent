# Hybrid AI Video Production Agent

**Video pembelajaran 3D dengan Remotion dan Three.js** · [Versi 2.1.0-beta.1](https://github.com/lino29/hybrid-ai-video-production-agent/releases/tag/v2.1.0-beta.1)

Mulai dari topik, bahan ajar, rekaman atau storyboard final. Skill membantu agen merencanakan adegan, mengarahkan kamera, menyelaraskan narasi, dan memeriksa hasil sebelum ekspor.

[Instruksi agen](SKILL.md) · [Instalasi](docs/instalasi.md) · [Contoh penggunaan](docs/penggunaan.md) · [Pengujian](docs/pengujian.md) · [Unduh ZIP](https://github.com/lino29/hybrid-ai-video-production-agent/releases/download/v2.1.0-beta.1/hybrid-ai-video-production-agent-v2.1.0-beta.1.zip)

## Buat video dengan satu perintah

Salin blok berikut ke Muse atau agen lain yang bisa membaca GitHub. Untuk materi lain, ganti judul dan dua kalimat tentang hal yang harus terlihat. Sesuaikan kelas, ukuran, durasi dan berkas hasil bila perlu.

```text
Gunakan skill dari https://github.com/lino29/hybrid-ai-video-production-agent (cabang main).
Baca VERSION, SKILL.md dan docs/penggunaan.md. Ikuti bagian “Alur untuk agen”.
Siapkan skill lalu langsung buat video 3D “Bagaimana cara kerja Wi-Fi?”
untuk kelas X SMK TJKT, 1920 × 1080, 30 fps, 90 detik.
Tampilkan permintaan video dari ponsel dan perjalanan balasannya.
Saat internet terputus, tunjukkan ponsel tetap dapat membuka berkas
yang dibagikan laptop melalui Wi-Fi lokal.
Gunakan narasi Indonesia, takarir dan zoom tepat saat objek disebut.
Setelah pemeriksaan lulus, serahkan MP4, SRT dan proyek Remotion.
Jika ada kendala, berikan hasil yang tersedia serta bagian yang belum diuji.
```

**Sudah memiliki materi final?** Lampirkan berkas dalam pesan yang sama dan gunakan [perintah untuk naskah, rekaman dan storyboard](docs/penggunaan.md#dengan-naskah-rekaman-dan-storyboard-final). Untuk meninjau video sebelum ekspor, minta pratinjau bersuara dan persetujuan manual.

### Alur untuk agen

Baca [panduan kerja](docs/penggunaan.md#alur-untuk-agen) dan [instruksi inti](SKILL.md). Ikuti tugas dari pesan pengguna. Contoh di dokumentasi hanya ilustrasi. Jika tugas mencakup produksi, lanjutkan setelah penyiapan dan uji alat. Jika ukuran sudah jelas, gunakan langsung. Jika pengguna belum menentukan ukuran video baru dan belum meminta agen memilihnya, tampilkan [menu resolusi](references/pengaturan.md) dan tunggu pilihan.

| Kemampuan agen | Hasil yang dapat diserahkan |
| --- | --- |
| Dapat merender dan memeriksa gambar serta suara | MP4 setelah pemeriksaan dan persetujuan yang diperlukan, beserta berkas lain yang diminta |
| Dapat menulis kode tetapi belum bisa menyelesaikan ekspor | Proyek Remotion yang dapat diedit, perintah render dan status pengujian |
| Hanya dapat membaca dan menulis teks | Naskah, storyboard, arahan kamera dan perkiraan waktu |

Hormati batas permintaan pengguna. Jika ada kendala, jelaskan hasil yang tersedia dan pemeriksaan yang belum dilakukan. Tanpa akses GitHub, gunakan paket yang diberikan pengguna. [Panduan instalasi](docs/instalasi.md) mencakup cara menggunakan ZIP.

## Uji instalasi saja

Pilih perintah ini hanya untuk mengecek kesiapan agen sebelum membuat video.

```text
Pasang skill dari https://github.com/lino29/hybrid-ai-video-production-agent.git
dengan git clone ke folder baru. Jika sudah berupa salinan Git dari repositori ini,
periksa perubahan lokal dan jalankan git pull --ff-only di main hanya saat bersih.
Pertahankan pekerjaan lokal. Baca SKILL.md dan VERSION di folder utama.
Jalankan node --test assets/qa/uji.mjs dan python3 scripts/review.py tools.
Laporkan versi, hasil uji, dan apakah skill aktif untuk sesi ini atau tersimpan. Jangan membuat video dahulu.
```

### Instalasi dari terminal

```sh
git clone https://github.com/lino29/hybrid-ai-video-production-agent.git
cd hybrid-ai-video-production-agent
cat VERSION
node --test assets/qa/uji.mjs
python3 scripts/review.py tools
```

Gunakan Node.js 22.12+ dan Python 3.10+. Untuk menguji klip dan merender, siapkan FFmpeg, ffprobe dan dependensi proyek sesuai [panduan Remotion](references/template.md).

## Contoh storyboard saja setelah skill aktif

> Buat storyboard 3D tentang cara kerja Wi-Fi untuk kelas X SMK TJKT. Gunakan 1920 × 1080, 30 fps dan 90 detik. Tunjukkan ponsel meminta video, menerima balasan dan membuka berkas dari laptop ketika internet terputus. Sertakan narasi, waktu aksi dan sasaran kamera. Berhenti sebelum render.

## Peta repositori

| Lokasi | Kegunaan |
| --- | --- |
| [SKILL.md](SKILL.md) | Instruksi utama yang dibaca agen |
| [agents/](agents/) | Metadata untuk pemanggilan skill |
| [references/](references/) | Pengaturan, narasi, kamera, produksi dan pemeriksaan |
| [scripts/](scripts/) | Pemilihan jalur, diagnosis dan uji MP4 |
| [assets/qa/](assets/qa/) | Pemeriksaan per adegan dan pengujian otomatis |
| [assets/panel-surya/](assets/panel-surya/) | Contoh proyek Remotion yang dapat disalin |
| [docs/](docs/) | Panduan guru, instalasi dan pengujian |

Simpan video, rekaman dan pekerjaan murid di luar repositori. Proyek baru memerlukan pemetaan kondisi visualnya sendiri. Peninjau tetap perlu melihat dan mendengarkan hasil render.

## Versi dan pembaruan

Gunakan `git pull --ff-only` dari salinan Git yang bersih di cabang `main`. Unduhan manual tersedia di [Releases](https://github.com/lino29/hybrid-ai-video-production-agent/releases). Agen tanpa Git dapat membaca [latest.json](latest.json) untuk memperoleh alamat ZIP dan SHA-256. Lihat [riwayat perubahan](CHANGELOG.md).
