# Pemeriksaan teknis 2.1.0-beta.1

## Uji paket

Dari akar paket gunakan Node.js 22.12+ untuk contoh dan Python 3.10+. FFmpeg dan ffprobe diperlukan untuk uji bukti. Uji pertama dapat dijalankan tanpa npm atau proyek pengguna.

```sh
node --test assets/qa/uji.mjs
node assets/qa/uji-bukti.mjs
python3 scripts/review.py tools
```

Uji kedua memakai data sintetis lokal yang dihapus setelah selesai. Untuk contoh panel salin assets/panel-surya secara utuh ke direktori proyek. Jalankan npm ci, npm test dan node qa/kontrol.mjs check. Periksa perubahan waktu dan suara sebelum penggunaan nyata.

## Integrasi proyek lain

1. Periksa package.json dan render.mjs. Untuk salinan dengan struktur seperti template atau Wi-Fi Muse jalankan dari paket `python3 assets/qa/pasang.py /jalur/salinan`. Pemasang menyimpan cadangan, menyalin kontrol.mjs dan klip.mjs, lalu menambahkan pemeriksaan hanya pada mode final. Jika struktur berbeda, salin kedua modul ke qa/ lalu panggil `node qa/kontrol.mjs final` dari akar proyek sebelum ekspor. Hentikan saat kode keluar tidak nol. Periksa semua jalur render akhir agar tidak melewati pemeriksaan. Jangan timpa pengaman yang ada.
2. Agen membuat qa/plan.json dan qa/sample.mjs sesuai proyek. Contoh kerja lengkap di assets/panel-surya/qa. Jangan gunakan data contoh panel untuk topik lain. Periksa bahwa nilai props, entry, composition, fps, durasi dan rasio bukti sama dengan komposisi final. Selaraskan judul, takarir, peristiwa dan pose dari sumber waktu yang sama.
3. Jalankan dari proyek `node qa/kontrol.mjs plan` lalu `node qa/kontrol.mjs check`. Perbaiki semua masalah. Lakukan juga pratinjau ringan lebih awal, termasuk transisi lintas adegan, sebelum membayar biaya render besar.
4. Untuk bukti pada resolusi sasaran jalankan `node qa/klip.mjs S01` dengan ID yang sesuai atau `node qa/klip.mjs` untuk semua dari folder bukti kosong. Modul merender satu per satu, masing-masing satu pekerja. Total klip dapat sepanjang video. Untuk permintaan pratinjau tertentu saja batasi pada bagian yang diizinkan. Modul memeriksa kondisi semua frame sebelum membuat bukti dan menyimpan identitas sumber serta SHA-256 klip. Simpan bukti di luar src, qa dan public.
5. Sesudah klip lengkap jalankan `node qa/kontrol.mjs prepare`. Tinjau setiap klip dan sambungannya. Isi bukti/review.json hanya dari pengamatan. Isi reviewer, observed (jelaskan hasil yang terlihat), status lulus/revisi/belum dan untuk setiap cue tulis frame global aktual, heard dalam detik absolut jika bersuara, serta seen. Nilai material, reviewed dan listened hanya benar setelah pemeriksaan terkait. Jika approval aktif, approved dan approvalNote harus didasarkan pada persetujuan pengguna yang nyata. Jangan menyetujui sendiri.
6. Jalankan `node qa/kontrol.mjs final`. Jika kode keluar nol lanjutkan melalui perintah render yang dijaga, lalu periksa video memakai scripts/check_video.py dengan --width, --height, --fps, --seconds dan --no-audio bila relevan. Putar hasil akhir. Periksa sambungan dan kesamaan isi dengan cuplikan. Jika ada perubahan arsipkan bukti lama, ulangi bagian yang bermasalah, buat ulang seluruh bukti terikat versi sebelum final. Jangan membuka validasi dengan menulis ulang identitas klip.

## Kontrak data

- plan.json memuat width, height, fps, frames, voice boolean, approval boolean, composition, entry, props dan shots. Gunakan approval=true bila guru meminta peninjauan. Setiap shot memiliki id unik, batas from/to absolut [awal,akhir), goal, proof, expect berupa keadaan yang berlaku sepanjang shot, joins opsional dan cues. Untuk joins beri pasangan {a,b,eps} dengan nama titik dunia dan jarak toleransi dalam satuan model. Jangan gunakan toleransi untuk menutupi sambungan nyata yang putus.
- src/narasi.json memakai baris [awalDetik,akhirDetik,teks] berurutan tanpa tumpang tindih, atau [] untuk tanpa narasi. Tiap frasa bernomor mulai 1 wajib dipetakan. Gunakan satu cue per aksi penting. Setiap cue mempunyai id unik, line, quote persis, word, at dalam detik absolut, tol dalam detik, hold dalam frame, action, target, minWidth (fraksi lebar layar) dan state yang harus benar selama hold. Untuk jeda murni gunakan silent=true tanpa line. Waktu pemicu awal adalah hasil ukur aktual atau perkiraan yang harus ditandai di laporan. Usulan awal tol 0,20 detik, sesuaikan dengan tujuan. Gunakan ongoing=true hanya untuk keadaan yang sudah berlangsung saat disebut. Untuk aksi baru, periksa awal sebenarnya dan jangan gunakan ongoing. Pisahkan pengulangan dengan ID aksi berbeda.
- sample(frame,fps) mengembalikan facts (kondisi aktual), events (boolean aksi), points (titik dunia [x,y,z]), boxes (kotak sasaran [kiri,atas,lebar,tinggi] dinormalisasi 0–1) dan overlays berupa daftar {name,box} lapisan di depan yang menghalangi sasaran. Ambil dari fungsi renderer atau pengukuran nyata. Jangan mengisi nilai harapan sebagai pengamatan. Masukkan hanya area fokus penting, hitung posisi sesudah proyeksi. Uji ulang bingkai yang sama dalam urutan berbeda. Contoh panel hanya mengukur perkiraan area fokus serta zona judul/takarir, bukan seluruh geometri.
- Jangan melewatkan pengujian lapisan DOM, Canvas, kamera, kedalaman dan gerakan aktual. Kotak yang bersinggungan menandai risiko. Evaluasi lewat gambar dan sesuaikan bidang pengukuran bila perlu. Skrip tidak mengenali kata dari audio, piksel, kebenaran isi, identitas pemeriksa atau keaslian persetujuan. Ia menguji keterkaitan waktu yang dimasukkan, metadata, konsistensi serta kelengkapan. Pemeriksaan materi, gerakan, pengucapan dan keterbacaan tetap tugas peninjau. Jika tidak bisa dilakukan, beri status belum dan serahkan pratinjau.
