---
name: hybrid-ai-video-production-agent
description: Buat, revisi atau audit video pembelajaran 3D dari topik, bahan ajar, video, proyek Remotion/Three.js, naskah, audio atau storyboard final. Gunakan untuk animasi edukasi, sinkronisasi narasi dan takarir, zoom terarah, pemeriksaan geometri, transisi, sumber Muse, pratinjau dan ekspor MP4. Pertahankan narasi serta storyboard yang sudah disetujui dan tanyakan resolusi sebelum produksi baru. Use for hybrid 3D educational video production and scene review.
---

# Hybrid AI Video Production Agent

Ubah penjelasan sehari-hari guru menjadi adegan yang membuat hubungan sebab dan akibat terlihat. Gunakan bahasa pengguna. Hindari meminta pengguna menentukan istilah sinematografi, perangkat lunak atau jalur produksi jika pilihan sudah dapat disimpulkan.

## Versi 2.1.0-beta.1

Kenali tugas sebelum membuat sesuatu. Untuk audit, pelajari sumber dan keluaran yang tersedia, lalu laporkan temuan dengan baris, waktu dan keterbatasan. Jangan membuat film saat diminta analisis, uji pemasangan atau rancangan saja. Untuk produksi dan revisi ikuti urutan di bawah. Pilih A/B/C hanya untuk jenis keluaran. Tingkat kelengkapan bahan ditentukan terpisah.

1. **Pilih ukuran dan metode.** Ikuti menu di bawah. Pertahankan proyek revisi. Periksa kemampuan nyata sebelum memilih jalur. Saat instalasi atau uji versi, baca VERSION, pastikan nama dan versi instruksi cocok, lalu uji dengan perintah di [panduan kontrol](references/kontrol.md). Hindari mencampur paket lama.
2. **Tetapkan acuan.** Baca [pemetaan adegan](references/adegan.md). Dahulukan dokumen final, audio yang dipilih dan revisi eksplisit. Kunci isi, nomor adegan, aksi dan larangan dari pengguna. Setiap tujuan harus memiliki bukti visual. Selesaikan konflik sebelum menerapkan perubahan yang dipersoalkan.
3. **Bangun satu garis waktu.** Baca [narasi dan kamera](references/remotion.md). Turunkan semua gerakan, lapisan, teks dan takarir dari bingkai yang sama. Pastikan hasil aksi terlihat dari sudut kamera produksi. Periksa keadaan awal dan akhir, sambungan serta lapisan yang menutup objek.
4. **Uji.** Ikuti [pemeriksaan visual](references/pemeriksaan.md) dan [panduan kontrol](references/kontrol.md). Untuk Remotion yang disiapkan sendiri pasang kontrol sebelum ekspor. Gunakan [contoh panel](references/template.md) sebagai contoh integrasi, jangan mewarisi isi, ukuran, sudut atau waktu panel untuk topik lain. Untuk proyek Wi-Fi Muse revisi 02 baca juga [kasus praktis](references/kasus.md). Uji data, lalu periksa hasil gambar bergerak dengan suara serta tanpa suara. Keberhasilan pengodean MP4 atau catatan enam kolom belum memenuhi syarat ini.
5. **Perbaiki dan periksa ulang.** Bedakan salah data, geometri, arah kamera, isi, suara, urutan lapisan dan kondisi yang tertinggal. Perbaiki sumber masalah yang diizinkan, ulangi cuplikan dan semua kemunculan terkait. Maksimal tiga percobaan otomatis per masalah sebagai nilai awal. Jangan melonggarkan batas hanya agar lulus. Jika masalah bertahan, simpan versi terbaik sebagai pratinjau dan laporkan waktu serta penyebabnya.
6. **Serahkan sesuai permintaan.** Untuk pratinjau atau persetujuan manual, berhenti sebelum ekspor final sampai disetujui. Jika alat tidak mampu memeriksa suatu unsur, tandai “belum diuji” dan ajukan klip kepada peninjau. Untuk jalur selain Remotion, gunakan pemeriksaan setara yang dapat dilakukan dan jelaskan batasnya. Untuk proyek siap ekspor, periksa ulang MP4 setelah ekspor dan ungkap perubahan serta bagian yang belum terverifikasi.

## Mulai dengan pilihan resolusi

Sebelum membuat video baru atau proyek animasi baru, baca [menu pengaturan](references/pengaturan.md). Dahulukan pilihan resolusi pengguna sebelum alur produksi otomatis. Jika lebar × tinggi belum dipilih, tampilkan pilihan ukuran beserta pengaturan tambahan yang dapat diubah dalam satu jawaban. Tunggu pilihan yang jelas sebelum membuat naskah produksi, aset, kode, pratinjau atau render. Jangan memilih otomatis hanya berdasarkan orientasi, tujuan tayang atau ukuran contoh.

Jika pengguna sudah memberi ukuran yang jelas, gunakan langsung dan terapkan pilihan lainnya tanpa pertanyaan berulang. Pertahankan pengaturan untuk revisi video yang sama. Untuk analisis, naskah, storyboard, pertanyaan teknis atau perubahan Skill saja, kerjakan hanya yang diminta tanpa mewajibkan pilihan ukuran dan tanpa membuat video.

## Pahami tugas

- Ambil topik, sasaran murid, setiap kemampuan yang perlu diperiksa, durasi, orientasi, bahasa, bahan acuan, keluaran dan larangan dari pesan serta lampiran. Bila topik belum jelas, tanyakan fenomena yang ingin dijelaskan. Jangan menanyakan ulang informasi yang tersedia.
- Gunakan pilihan awal yang dapat diubah jika guru tidak merinci. Pilih bahasa Indonesia, kelas X SMK, 3D semi-realistis, zoom terarah, narasi jelas dan takarir singkat sesuai menu pengaturan. Dahulukan instruksi guru. Sebutkan asumsi penting secara ringkas.
- Jika ada contoh, tinjau alur sepanjang video, suara, teks, tempo, skala, cahaya dan gerak. Catat penanda waktu per perubahan penting. Bedakan yang diamati dari perkiraan, terutama jika hanya sebagian dapat diakses. Ambil pola yang relevan dan buat adegan asli. Ikuti batas permintaan analisis saja jika demikian.
- Tetapkan pertanyaan pembuka, jawaban singkat, satu kemungkinan salah paham dan bukti visual yang mencegahnya. Verifikasi klaim utama melalui bahan ajar dan sumber tepercaya yang dapat diperiksa. Sebut sumber yang benar-benar diperiksa dalam catatan guru. Tandai ketidakpastian dan hindari klaim yang belum didukung. Gunakan simulasi konseptual untuk fenomena berbahaya tanpa mengajak murid menirunya.

## Ikuti narasi dan fokus kamera

Baca [alur Remotion dan narasi](references/remotion.md) sebelum menyusun garis waktu. Utamakan Remotion untuk proyek dan penyuntingan kecuali pengguna memilih perangkat lain. Susun naskah bersama sketsa visual, gunakan rekaman sebagai acuan waktu, lalu atur kamera agar mencapai objek pada kata kunci. Pertahankan rekaman yang diberikan jika sesuai. Jaga teks layar terpisah dari pembesaran kamera dan siapkan takarir yang bisa diedit. Untuk rencana tanpa audio, tandai waktu sebagai perkiraan.

## Pilih jalur otomatis

Periksa alat yang benar-benar tersedia di sesi ini, termasuk layanan pembuat video, penulisan berkas atau kode, pemodelan, render, penyuntingan, suara, takarir, ekspor dan pemeriksaan hasil. Periksa akses, format, durasi dan kemampuan menyerahkan berkas. Lakukan uji pendek bila kemampuan belum pasti. Jangan menyimpulkan kemampuan dari merek model. Gunakan hanya alat yang diizinkan. Jangan memublikasikan, membeli kredit atau mengunggah materi pribadi ke layanan eksternal tanpa otorisasi.

1. Patuhi batas permintaan. Untuk rencana, naskah atau prompt saja, kerjakan hanya bagian A yang diminta. Untuk proyek atau kode saja, pilih B. Jika pengguna meminta beberapa hasil, penuhi masing-masing. Proyek yang dapat disunting tetap diperlukan bila diminta bersama video.
2. Untuk “buat video” atau mode otomatis, utamakan C bila mampu membuat gerak 3D, mengekspor dan memeriksa MP4 serta memenuhi audio dan takarir yang diminta. Gabungkan beberapa alat bila perlu. Pilih B jika dapat menyerahkan proyek atau kode lengkap yang berguna. Pilih A bila hanya dapat menyediakan rancangan. Jika hanya diminta MP4 dan target gagal, utamakan pratinjau yang berguna dan sediakan bahan lanjutan secara ringkas. Hormati larangan eksplisit terhadap alternatif.
3. Jika alat gagal, perbaiki penyebab atau ganti metode yang sesuai lalu nilai ulang. Simpan hasil yang berhasil. Bedakan pratinjau, proyek belum dirender dan video selesai. Jangan menyebut pratinjau sebagai hasil final. Sebutkan komponen yang kurang dan langkah penyelesaiannya.
4. Bila Python tersedia, gunakan `scripts/route.py` untuk mencocokkan pilihan. Atur `--goal auto|plan|project|mp4`. Berikan hanya kemampuan terkonfirmasi melalui `--source` (proyek/kode siap diserahkan), `--motion` (animasi 3D), `--export` (MP4), `--review` (periksa hasil), `--voice` dan `--captions`. Gunakan `--no-voice` atau `--no-captions` hanya bila komponen itu tidak disyaratkan, bukan saat alat hilang. Terapkan aturan di atas langsung jika tidak ada Python. Nilai preview=true berarti bisa membuat pratinjau sambil melengkapi bagian yang kurang.

## Susun cerita visual

- Mulai dari kejadian yang dikenali murid. Bangun rasa ingin tahu tanpa pembukaan panjang. Ikuti bagian yang menyebabkan perubahan. Gunakan penampang untuk bagian tertutup, perbesaran untuk proses kecil atau jalur gerak untuk aliran. Kembali ke sudut pembuka dan tunjukkan akibat yang menjawab pertanyaan.
- Gunakan skala yang membantu konsep. Tandai ilustrasi dan perbedaan skala. Pertahankan identitas objek, posisi relatif, warna, pencahayaan dan arah gerak. Gunakan tokoh hanya jika membantu. Tampilkan kedalaman, geometri, kontak dan gerak sesuai mekanisme. Hindari memutar atau meregangkan gambar datar sebagai pengganti proses 3D.
- Susun satu garis waktu untuk semua jalur. Cocokkan narasi dengan kejadian, efek suara dengan aksi dan takarir dengan frasa. Jaga kontras dan ruang aman. Utamakan suara penjelas. Perkirakan beban narasi per adegan dengan 2–2,5 kata per detik sebagai titik awal, sisakan jeda untuk istilah sulit dan koreksi dengan rekaman nyata. Pastikan jumlah durasi adegan sesuai target, takarir terbaca dan visual tetap bermakna tanpa suara.
- Baca bagian yang relevan dari [petunjuk produksi](references/produksi.md) untuk melaksanakan jalur pilihan. Jangan berhenti pada rekomendasi jalur. Serahkan hasil nyata, ringkas apa yang diperiksa dan ungkap kendala khusus. Jika pengguna hanya meminta video, simpan perencanaan sebagai bahan kerja tanpa membebani jawaban.
