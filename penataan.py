"""One-time move of verified archives to a normal skill tree."""
from pathlib import Path
from zipfile import ZipFile
import hashlib, json, subprocess
def git(*args):
    return subprocess.check_output(['git', *args], text=True).strip()
expected = {'CHANGELOG.md': '9b79d0300110218670c012ac5be98761ca8853a073ce23b007a3c0fa8bba6aa9', 'PANDUAN.md': 'd6f724633f925b1f8f0ee3e3964d428b6b12854fb7a4731b18752a443e987bfa', 'README.md': 'bd4259dfcebbcb7f169fcaea1c7f0a78c3653092b2ea3c657864b557bd9702e8', 'SHA256SUMS-v2.1.0-beta.1.txt': '619cd7feaa056210045f1959df19ad43c905462f8ce96e90c66f1d9071f72e84', 'Uji-v1.txt': '72662cafd2d26268d7b09dec835a6151e2957f11e06f0fd190adc784cb672925', 'hybrid-ai-video-production-agent-v1.0.0.zip': '3b772de97ad3e1419ac69fe073dc039170bb6793aa7cf057570661267daf6f07', 'hybrid-ai-video-production-agent-v2.0.0-beta.1.zip': 'b9bfaf8ad641b814a458906db7c976fdefa2c1b1f735df47d8bb7a4a42ec592f', 'hybrid-ai-video-production-agent-v2.1.0-beta.1.zip': 'e6a4bf699c6e4bb86fa78129327635724c6192e06cff2834fc7a6b464a521262', 'kontrol.md': 'a9106a18de984bf957ccb8095821596d5ba6f1dac3711b672bcb534a679e3f98', 'latest.json': 'eccdca04b5c9f73f364c13e6499321af633c89367de2f6a1f070a4f2a301eb52', 'latest.zip': 'e6a4bf699c6e4bb86fa78129327635724c6192e06cff2834fc7a6b464a521262', 'pemeriksaan.md': 'caf863385a0214dad7eb3711c5139ac8009360a4c72a3d900bc38b3677ca677d', 'source-v1.0.0.zip': '6e288667b72ddcd9739295d454c5a8851f85b103d54c22399f42848cf16716a3', 'source-v2.0.0-beta.1.zip': 'e317a309389b9556f7f3d13a1c77aea8ec7af33507877c6204bb996fc9008435', 'template.md': '7f5717aa8f8c85f83cd9c8b22bb3af036da7b9ab596caec90cae7b8e147a864e'}
for filename,digest in expected.items():
    if hashlib.sha256(Path(filename).read_bytes()).hexdigest()!=digest:
        raise SystemExit('File changed: '+filename)
m=json.loads(Path('latest.json').read_text())
archive=Path(m['file'])
data=archive.read_bytes()
assert m['version']=='2.1.0-beta.1'
assert hashlib.sha256(data).hexdigest()==m['sha256']=='e6a4bf699c6e4bb86fa78129327635724c6192e06cff2834fc7a6b464a521262'
assert Path('latest.zip').read_bytes()==data
old=['hybrid-ai-video-production-agent-v1.0.0.zip','hybrid-ai-video-production-agent-v2.0.0-beta.1.zip','source-v1.0.0.zip','source-v2.0.0-beta.1.zip']
for file in old:
    tag='v1.0.0' if file.endswith('v1.0.0.zip') else 'v2.0.0-beta.1'
    assert git('rev-parse',tag+':'+file)==git('hash-object',file), file
with ZipFile(archive) as z:
    assert not z.testzip() and len(z.namelist())==37
    for name in z.namelist():
        root,rel=name.split('/',1)
        assert root==m['folder'] and not Path(rel).is_absolute() and '..' not in Path(rel).parts
        p=Path(rel)
        assert p.parts[0] in ('agents','assets','references','scripts','SKILL.md','VERSION')
        p.parent.mkdir(exist_ok=True,parents=True)
        with p.open('xb') as dest:
            dest.write(z.read(name))
for file in ['kontrol.md','template.md','pemeriksaan.md']:
    assert Path(file).read_bytes()==(Path('references')/file).read_bytes()
    Path(file).unlink()
Path('docs').mkdir()
Path('Uji-v1.txt').rename('docs/Uji-v1.txt')
for file in old+['latest.zip',m['file'],'PANDUAN.md','SHA256SUMS-v2.1.0-beta.1.txt']:
    Path(file).unlink()
m['download_url']='https://github.com/lino29/hybrid-ai-video-production-agent/releases/download/v'+m['version']+'/'+m['file']
Path('latest.json').write_text(json.dumps(m,indent=2)+'\n')
assert Path('VERSION').read_text().strip()==m['version']
Path(".gitignore").write_text(r"""node_modules/
__pycache__/
*.py[cod]
.env
.env.*
!.env.example
.DS_Store
out/
dist/
bukti/
*.log
*.zip
*.mp4
*.wav
*.mp3
*.webm
""", encoding="utf-8")
Path("README.md").write_text(r"""# Hybrid AI Video Production Agent

**Video pembelajaran 3D dengan Remotion dan Three.js** · [Versi 2.1.0-beta.1](https://github.com/lino29/hybrid-ai-video-production-agent/releases/tag/v2.1.0-beta.1)

Mulai dari topik, bahan ajar, rekaman atau storyboard final. Skill membantu agen merencanakan adegan, mengarahkan kamera, menyelaraskan narasi, dan memeriksa hasil sebelum ekspor.

[Instruksi agen](SKILL.md) · [Instalasi](docs/instalasi.md) · [Contoh penggunaan](docs/penggunaan.md) · [Pengujian](docs/pengujian.md) · [Unduh ZIP](https://github.com/lino29/hybrid-ai-video-production-agent/releases/download/v2.1.0-beta.1/hybrid-ai-video-production-agent-v2.1.0-beta.1.zip)

## Mulai dengan Muse

Salin perintah ini ke agen yang mendukung Git dan akses berkas.

> Pasang skill dari https://github.com/lino29/hybrid-ai-video-production-agent.git dengan git clone ke folder baru. Jika sudah berupa salinan Git dari repositori ini, periksa perubahan lokal dan jalankan git pull --ff-only di main hanya saat bersih. Pertahankan pekerjaan lokal. Baca SKILL.md dan VERSION di folder utama. Jalankan node --test assets/qa/uji.mjs dan python3 scripts/review.py tools. Laporkan versi, hasil uji, dan apakah skill aktif untuk sesi ini atau tersimpan. Jangan membuat video dahulu.

### Instalasi dari terminal

```sh
git clone https://github.com/lino29/hybrid-ai-video-production-agent.git
cd hybrid-ai-video-production-agent
cat VERSION
node --test assets/qa/uji.mjs
python3 scripts/review.py tools
```

Gunakan Node.js 22.12+ dan Python 3.10+. Untuk menguji klip dan merender, siapkan FFmpeg, ffprobe dan dependensi proyek sesuai [panduan Remotion](references/template.md).

## Coba dengan materi kelas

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
""", encoding="utf-8")
Path("CHANGELOG.md").write_text(r"""# Riwayat versi

## v2.1.0-beta.1 · 22 Desember 2026

- Paket [v2.1.0-beta.1](https://github.com/lino29/hybrid-ai-video-production-agent/releases/download/v2.1.0-beta.1/hybrid-ai-video-production-agent-v2.1.0-beta.1.zip) tersedia di Releases. Kode sumber berada di direktori utama. Manifes latest.json memuat URL dan SHA-256 arsip.
- Pemetaan frasa dan storyboard final, pemeriksaan kondisi tiap frame, hubungan port, kamera dan lapisan penghalang.
- Pemeriksaan bukti cuplikan yang terikat pada revisi sumber, penghentian ekspor melalui jalur render yang dilengkapi kontrol.
- Contoh panel surya, 16 uji unit dan 5 tahap pemeriksaan bukti sintetis. Pemeriksaan khusus Wi-Fi memerlukan kode sumber revisi yang cocok dan dependensinya.
- Proyek baru perlu penghubung antara pemeriksaan dan gambar aktual. Peninjau tetap memeriksa isi gambar, istilah, gerakan dan pelafalan.

## [v2.0.0-beta.1](https://github.com/lino29/hybrid-ai-video-production-agent/releases/tag/v2.0.0-beta.1) · 22 Desember 2026

Versi uji. Memuat seluruh jalur versi awal dan penambahan berikut.

- Proyek Panel Surya dengan lintasan kamera, data aksi dan narasi, takarir, pratinjau, pengaturan pekerja CPU dan memori, serta CRF 16.
- Pemeriksaan FPS opsional, deteksi program, perhitungan bingkai dan pemeriksaan kelengkapan bukti.
- Alur koreksi dari tangkapan layar, contoh rumah PLTA dan pemeriksaan bagian yang berulang.
- Uji mandiri dan panduan kembali ke versi awal.

Batas uji mencakup pemeriksaan struktur, data waktu, satu gambar hasil render dan dua MP4 contoh. Pengujian penuh di Muse untuk versi Beta masih diperlukan. Pemeriksa laporan tidak mengenali objek dari piksel. Kesalahan atap PLTA tetap harus diperbaiki pada proyek sumbernya.

## [v1.0.0](https://github.com/lino29/hybrid-ai-video-production-agent/releases/tag/v1.0.0) · 21 Desember 2026

Versi awal. Delapan berkas dari paket semula, menu A–G, tiga jalur keluaran, panduan narasi dan Remotion, pencocokan kemampuan, pemeriksaan teknis MP4. Nomor versi diberikan untuk membedakan arsip awal saat pengujian.
""", encoding="utf-8")
Path("docs/instalasi.md").write_text(r"""# Instalasi dan pembaruan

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
""", encoding="utf-8")
Path("docs/penggunaan.md").write_text(r"""# Menggunakan skill di kelas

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

[Panduan teknis](pengujian.md) · [Kembali](../README.md)
""", encoding="utf-8")
Path("docs/pengujian.md").write_text(r"""# Pengujian lokal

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
""", encoding="utf-8")
Path('penataan.py').unlink()
