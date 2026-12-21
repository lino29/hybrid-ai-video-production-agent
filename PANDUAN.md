# Panduan uji untuk guru dan agen

## Memilih paket

Pilih v2.0.0-beta.1 untuk uji baru. Gunakan v1.0.0 untuk membandingkan perilaku sebelumnya dengan [panduan awal](Uji-v1.txt). Simpan salinan proyek lama. Jangan aktifkan dua versi dengan nama yang sama dalam satu sesi. Pada repositori privat, agen perlu akses baca yang diizinkan. ZIP dapat diunggah langsung ke agen untuk menghindari berbagi kredensial.

## Menghubungkan Muse

Unggah ZIP versi yang dipilih. Jika agen tidak dapat membukanya, ekstrak folder dan berikan SKILL.md beserta references untuk sesi teks. Sertakan scripts dan assets jika agen dapat menjalankan program. Pastikan SKILL.md terletak langsung di dalam folder hybrid-ai-video-production-agent. Sesuaikan lokasi impor dengan platform.

> Baca paket yang saya unggah. Sebutkan versi dari isi paket atau nama arsip. Periksa apakah instalasi berlaku untuk sesi ini atau dapat dimuat kembali. Jelaskan alat yang tersedia. Jangan membeli kredit, mengunggah rekaman atau membuat video.

Uji di sesi baru bila ingin memeriksa apakah instalasi tersimpan.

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

Untuk uji lewat Git, ekstrak arsip source-v1.0.0.zip atau source-v2.0.0-beta.1.zip dari salinan masing-masing versi terlebih dahulu. Simpan proyek di luar folder Skill. Nonaktifkan Beta pada agen uji, lalu impor kembali ZIP v1.0.0 di sesi bersih. Jangan menimpa pekerjaan lokal. Untuk membandingkan kedua versi melalui Git, dari folder utama repositori jalankan perintah berikut pada dua lokasi baru.

```sh
git worktree add --detach ../uji-awal v1.0.0
git worktree add --detach ../uji-beta v2.0.0-beta.1
```

Dalam arsip yang telah diekstrak, gunakan subfolder skills/hybrid-ai-video-production-agent dari satu lokasi per sesi. Samakan prompt, rekaman, ukuran, durasi dan fps sebelum membandingkan hasil.
