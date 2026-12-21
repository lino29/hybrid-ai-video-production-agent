# Petunjuk produksi menurut jalur

## A • Rencana yang bisa langsung dipakai

Buat tabel waktu mulai–akhir, dialog narator, aksi yang terlihat, kamera, teks, efek suara. Tambahkan acuan visual bersama dan prompt terpisah per adegan. Berikan takarir dengan waktu dalam SRT jika pengguna meminta atau paket akan diteruskan untuk produksi. Tandai waktu perkiraan sebelum ada rekaman suara. Buat satu blok arahan siap salin per klip, lengkap dengan durasi, rasio, objek yang tetap, keadaan awal, perubahan utama, posisi kamera, kondisi akhir dan kesalahan yang harus dihindari. Tulis teks layar di tahap penyuntingan bila generator merusak ejaan. Hindari parameter khusus alat yang belum diperiksa.

Contoh segmen pengembunan untuk klip 17–25 detik dari video 32 detik

> Durasi 8 detik, 9:16. Model 3D makro dengan dinding gelas vertikal tetap di kiri dan udara luar di kanan. Pertahankan pantulan jendela di sisi kiri. Dekati permukaan dari luar. Tampilkan molekul air berwarna biru yang tersebar di udara, lalu perlihatkan sebagian berkumpul di sisi luar yang dingin, membentuk tetesan cair. Pertahankan gerak acak dalam cairan. Akhiri dengan satu tetes di tengah bingkai. Jaga kaca tetap utuh, tanpa molekul menembusnya atau kabut yang menggambarkan uap air. Sisakan ruang untuk teks di bawah.

Pasangkan dengan “Saat udara cukup dingin, sebagian uap air berubah menjadi tetes air di luar gelas. Inilah pengembunan.” Munculkan label “Model partikel” saat skala berubah. Turunkan volume efek saat narasi masuk. Untuk topik ini periksa konsep pada https://www.acs.org/middleschoolchemistry/lessonplans/chapter2/lesson3.html atau rujukan setara.

## B • Proyek yang dapat disunting

- Pilih perangkat sasaran pengguna. Gunakan geometri 3D dan animasi terukur untuk penampang, mekanisme atau simulasi. Gunakan Blender untuk adegan luring atau Three.js bila pengguna memerlukan web interaktif. Pilih alternatif yang tersedia jika pengguna tidak menentukan alat.
- Pisahkan variabel waktu, kamera, materi, warna, teks dan pergerakan. Atur satu garis waktu dalam detik. Hitung awal serta akhir bingkai dari batas waktu absolut untuk mencegah galat pembulatan kumulatif. Gunakan satuan dan arah yang konsisten. Bedakan ilustrasi kualitatif dari perhitungan fisika.
- Buat berkas sumber lengkap, dependensi beserta versi yang dipakai, aset yang boleh disertakan atau pengganti prosedural, petunjuk membuka, memutar, merender dan mencari hasil. Gunakan jalur relatif. Hindari menghapus objek dari proyek pengguna. Bangun di berkas baru.
- Jika tersedia, jalankan proyek di lingkungan bersih. Periksa bingkai awal, perubahan penting dan akhir. Jika render belum tersedia, uji bagian yang dapat dijalankan dan beri tahu bagian yang belum diuji. Sertakan naskah dan petunjuk penyelesaian yang relevan. Saat hanya teks yang dapat diserahkan dan pengguna meminta kode, tampilkan sumber lengkap dalam blok kode dengan nama berkas.

## C • Video siap diputar

1. Pilih cara produksi per adegan. Gunakan geometri dan gerak terkontrol untuk mekanisme presisi. Untuk klip generatif, berikan acuan bentuk dan palet, lalu cocokkan pose akhir–awal antarklip. Jangan menyebut animasi bergaya 3D sebagai proyek 3D yang bisa disunting jika hanya tersedia klip jadi.
2. Gunakan rekaman narator atau suara sintetis yang sesuai bahasa. Dengarkan pelafalan istilah. Tentukan jeda dan waktu gambar berdasarkan rekaman. Jika terlalu panjang, ubah hanya durasi yang bebas atau naskah buatan sendiri yang belum dikunci. Laporkan konflik isi final dan mintalah keputusan sebelum mengubahnya. Hindari memotong kata atau mempercepat suara hingga sulit diikuti.
3. Render cuplikan pendek pada transisi tersulit lebih dahulu. Periksa proporsi, bayangan, kedalaman, tekstur, arah gerak, fokus, posisi takarir dan batas layar. Perbaiki sebelum render penuh. Buat seluruh segmen, gabungkan, campur suara, lalu tambahkan takarir selaras. Ikuti ukuran dan fps yang sudah ditetapkan di awal. Utamakan MP4 H.264, yuv420p dan AAC bila ada audio dan format tersebut sesuai.
4. Periksa berkas akhir. Jika Python, FFmpeg dan ffprobe tersedia, jalankan dari direktori Skill dengan ukuran dan waktu sasaran yang benar.

```sh
python3 scripts/check_video.py hasil.mp4 --width 1080 --height 1920 --seconds 32
```

Bandingkan juga fps yang dilaporkan dengan pilihan awal. Gunakan `--no-audio` hanya bila audio memang ditiadakan. Selisih durasi bawaan 0,5 detik dapat diubah melalui `--tolerance`. Kode keluar 0 hanya menandakan pemeriksaan teknis dasar berhasil. Kode 1 berarti ketidaksesuaian, kode 2 berarti pemeriksaan gagal. Gunakan pemeriksa setara bila alat berbeda.
5. Putar tanpa suara dan jawab pertanyaan belajar dari visual saja. Tinjau kembali sambil mendengarkan narasi. Cek frasa pertama dan terakhir, pengucapan, waktu teks, kebisingan, salah potong, distorsi dan jeda. Keberadaan trek audio tidak membuktikan narasi terdengar. Perbaiki segmen yang salah dan periksa kembali hasil gabungan. Serahkan tautan atau lampiran MP4 yang benar-benar ada dan dapat dibuka. Nyatakan batas uji jika ada.
