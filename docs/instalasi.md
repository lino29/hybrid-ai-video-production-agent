# Instalasi dan pembaruan

## Dengan Git

Gunakan folder baru jika instalasi sebelumnya berasal dari ZIP. Sesuaikan direktori induk dengan tempat agen menemukan skill. Simpan proyek yang sedang dikerjakan di lokasi terpisah.

```sh
git clone https://github.com/lino29/hybrid-ai-video-production-agent.git
cd hybrid-ai-video-production-agent
cat VERSION
node --test assets/qa/uji.mjs
python3 scripts/review.py tools
```

Minta agen membaca [SKILL.md](../SKILL.md), mengenali direktori ini dan melaporkan versi aktif. Jika platform hanya dapat membaca berkas, gunakan untuk sesi berjalan. Untuk menguji instalasi permanen, buka sesi baru dan periksa kembali versinya.

Untuk memperbarui, periksa `git remote get-url origin` dan `git status -sb`. Jika sumber sesuai, cabang main bersih dan tidak ada perubahan lokal, jalankan `git pull --ff-only` lalu ulangi pengujian. Jangan menimpa pekerjaan lokal. Untuk versi tertentu gunakan salinan terpisah dengan `git clone --branch v2.1.0-beta.1 --depth 1 https://github.com/lino29/hybrid-ai-video-production-agent.git uji-beta`.

## Tanpa Git

Gunakan [Releases](https://github.com/lino29/hybrid-ai-video-production-agent/releases) dan pilih paket bernama hybrid-ai-video-production-agent-v…zip dalam bagian Assets. Label Latest GitHub dapat menunjuk rilis stabil saat versi uji lebih baru tersedia. Untuk mengikuti versi uji yang disarankan, gunakan perintah ini.

> Baca https://raw.githubusercontent.com/lino29/hybrid-ai-video-production-agent/main/latest.json dan ambil download_url. Periksa bahwa URL mengarah ke https://github.com/lino29/hybrid-ai-video-production-agent/releases/download/ dan nama paket cocok dengan file. Unduh ZIP dengan mengikuti pengalihan HTTPS, cocokkan ukuran serta SHA-256 dengan bytes dan sha256. Berhenti bila tidak cocok. Ekstrak ke direktori baru dan cocokkan VERSION dengan version. Baca SKILL.md dan jalankan pengujian sesuai kemampuan platform. Pertahankan satu versi aktif per sesi.

Tautan lama ke ZIP di main digantikan oleh aset Releases. Pengguna perintah lama yang membatasi alamat ZIP ke raw.githubusercontent.com perlu memakai perintah di atas. Untuk unduhan manual di Linux letakkan ZIP dan SHA256SUMS.txt dari rilis yang sama dalam folder kosong, lalu jalankan `sha256sum -c SHA256SUMS.txt` sebelum mengekstrak.

[Contoh penggunaan](penggunaan.md) · [Pengujian](pengujian.md) · [Kembali](../README.md)
