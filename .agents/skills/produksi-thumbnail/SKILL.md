---
name: produksi-thumbnail
description: "Rancang, hasilkan, revisi, review dan arsipkan thumbnail YouTube animasi cerita Roblox berdasarkan judul, naskah, genre dan master karakter seri. Gunakan untuk visual hook, thumbnail production, benchmark komposisi, thumbnail thriller/misteri, kandidat A/B dan ekspor thumbnail yang disetujui."
---

# Produksi Thumbnail

Mulai dari AGENTS.md, episode.json, naskah aktif, plot/beat, dan series/<versi>/gaya.md. Buka turnaround dan ekspresi master tokoh yang dipakai; gunakan gambar aktual sebagai acuan produksi. Judul terbaru yang ditetapkan pengguna mengungguli judul kerja terdahulu. Jangan mengubah materi cerita atau master seri hanya untuk membuat thumbnail. Pisahkan fakta naskah, interpretasi promosi, dan keputusan yang sudah disetujui.

Baca [benchmark Hanz Films](references/benchmark-hanz-films.md) untuk pola umum dan batas inferensi. Baca [kasus EP001](../../../episodes/EP001-pulau-misterius/10-thumbnail/brief-v1.md) sebagai contoh iterasi berdasarkan persetujuan pengguna, bukan layout wajib semua episode. Acuan pihak ketiga hanya untuk studi komposisi: jangan menggambar ulang thumbnail, memakai karakter/logo pihak lain, atau mempublikasikan capture mereka.

## 1. Turunkan visual hook dari judul

- Tulis 1 kalimat janji cerita: siapa protagonis, situasi/lingkungan, ancaman atau anomali, hal yang dipertaruhkan, dan genre/emosi klik. Pilih beat yang mendukung janji itu.
- Jawab pertanyaan: apa yang bisa langsung dipahami dari gambar dan pertanyaan apa yang harus tetap terbuka? Jangan sekadar menggambar adegan tercantik. Hindari spoiler identitas antagonis, resolusi atau ancaman yang tidak ada dalam cerita.
- Tentukan informasi masing-masing media. Judul menyebut premis; gambar memberi bukti visual (ekspresi, gestur, lokasi, konflik); caption menambahkan satu pertanyaan/konsekuensi dari sudut pandang tokoh. Hindari caption yang hanya mengulang seluruh judul.
- Buat 3 konsep yang berbeda dalam pemicu klik (misteri, konflik, kontras, dilema, penemuan, ancaman/isolasi atau tenggat) jika belum ada pilihan arah. Jika pengguna memilih satu varian, iterasikan varian itu dan pertahankan elemen yang disetujui; jangan mengganti konsep tanpa alasan.

## 2. Staging, proporsi, dan ekspresi

Gunakan kanvas 16:9, satu konflik utama, satu atau dua pusat perhatian naratif. Proporsi awal (bukan aturan kaku): tokoh utama 35–55% lebar kanvas, kepala 20–40% tinggi, objek/ancaman sekunder 25–45% area konteks; siluet jauh boleh lebih kecil hanya bila masih terbaca pada pratinjau mobile. Tata gambar berdasarkan foreground, midground dan background, arah tatapan, garis perspektif, kontras nilai terang-gelap, dan jarak.

- Letakkan wajah paling ekspresif dekat foreground; cek alis, mata, arah pandang, mulut, bahu dan gestur bersama-sama. Ekspresi takut bukan hanya mata besar: tubuh membungkuk/menahan napas, berlindung, tangan mencengkeram benda dan kepala mengintip harus menceritakan aksi. Hindari pose generik yang tidak selaras dengan emosi.
- Pakai layout yang menguatkan pertanyaan: foreground besar + ancaman midground untuk dramatic irony; diagonal/leading line untuk urgensi; dua sisi untuk konflik/kontras; segitiga untuk relasi tiga karakter. Jaga ruang negatif dan pilihan fokus.
- Pastikan tangan/properti memiliki kontak fisik yang masuk akal. Pertahankan bentuk balok avatar, rambut, pakaian dan warna lokal sesuai master. Jangan menambahkan senjata, monster, kekuatan magis atau lore yang tidak didukung cerita.

## 3. Art direction mengikuti genre

| Genre/emosi | Warna/cahaya | Staging |
|---|---|---|
| Misteri / psychological thriller | Navy, teal gelap, kabut, cahaya amber kecil, aksen merah pekat jika relevan | Isolasi, ruang sempit, karakter berlindung, manusia dalam siluet/parsial, ancaman tertutup |
| Survival / petualangan | Kontras lingkungan, cahaya alam, warna penanda/harapan | Tujuan jauh, rintangan, arah gerak, action yang terbaca |
| Drama / pengkhianatan | Kontras ekspresi dan temperatur cahaya | Dua/lebih tokoh berinteraksi, gestur/objek bukti, tatapan |
| Fantasi / anomali | Warna dunia yang relevan, kontras tercipta dari aturan dunia | Perbedaan normal vs anomali/skala; efek hanya jika memang ada |

Untuk thriller, **jangan hanya menggelapkan gambar**. Pertahankan cahaya di wajah dan rim light pemisah bentuk, gunakan sumber cahaya di lokasi ancaman (misalnya doorway amber) secara strategis. Jangan menyamakan thriller manusia dengan hantu atau monster. Pertahankan karakter dan proporsi konsisten, emosi tajam, latar berfungsi sebagai bukti dan bukan dekorasi.

## 4. Caption dan desain huruf

- Gunakan 2–6 kata natural dalam bahasa Indonesia (atau sesuai audiens). Pisahkan 1–2 baris, kata kunci jauh lebih besar, sans-serif condensed bold, outline gelap dan shadow secukupnya. Uji varian tanpa teks bila gambar sudah cukup kuat.
- Warna caption mengikuti genre, bukan satu formula wajib. Contoh thriller EP001: AKU GAK BISA berwarna off-white, PULANG merah darah lebih besar dengan aksen tetesan kecil pada huruf saja. Hindari mengorbankan keterbacaan atau menambah kekerasan pada gambar hanya karena elemen tipografi.
- Sisakan margin sekitar 5% (panduan); jauhi pojok kanan bawah untuk overlay durasi. Jangan menutup mata, objek bukti, atau ancaman. Periksa ejaan kata demi kata.

## 5. Produksi dan iterasi

1. Isi salinan [template brief thumbnail](../../../templates/thumbnail.md) pada episode. Catat ID, judul terakhir, beat, konsep, caption persis, emosi, pratinjau komposisi, acuan karakter, prompt yang dipakai, risiko spoiler dan sumber.
2. Hasilkan 2–3 gambar terpisah dengan renderer proyek atau ImageGen. Gunakan master asli sebagai referensi karakter, bukan thumbnail channel rujukan. Jika revisi, berikan gambar sebelumnya dan master aktual. Nyatakan apa yang harus tetap dan perlakuan yang berubah (pose, atmosfer, posisi ancaman, warna teks, dll.).
3. Uji hasil pada 320×180 dan 160×90. Tanyakan apakah penonton dapat mengenali karakter, membaca ekspresi/caption, mengerti masalah dan menemukan ancaman/petunjuk dalam 1–2 detik. Perbesar atau beri backlight petunjuk yang hilang saat resize. Lakukan revisi terarah. Pertahankan kontras, jangan gunakan kecerahan seragam.
4. Review editorial pra-uji: kejelasan 25, rasa ingin tahu 25, emosi/genre 20, kesesuaian janji judul/naskah 20, identitas seri 10. Skor adalah heuristik milik studio, **bukan CTR atau prediksi performa**. Jangan berikan kepastian klik berdasarkan views.
5. Jika pengguna menyetujui, ekspor JPG/PNG 16:9 (target 1280×720 atau lebih besar, target ≤2 MB), jangan meregangkan; cek ejaan, artefak, wajah, posisi sosok/objek, crop, decode dan ukuran. Simpan kandidat lain bila dibutuhkan, tapi jangan jadikan kandidat sebagai final. Untuk menguji performa gunakan video dan judul yang sama; catat impressions, CTR, watch time share/retensi serta sumber traffic bila tersedia. Jangan unggah ke YouTube tanpa permintaan.

## 6. Arsip dan status

Buat folder opsional 10-thumbnail di episode. Simpan brief-v1.md, thumbnail-kandidat-v1-a.jpg (dst., bila diperlukan), dan hanya aset pilihan sebagai thumbnail-final-v1.jpg. Buat versi baru bila direvisi. Pada episode.json, tambahkan objek thumbnail berisi status kandidat atau disetujui, versi, file, brief, lebar, tinggi dan caption; jalur relatif ke episode. Approval thumbnail bukan approval master video. Catat keputusan di 09-review; jangan ubah status pilot/final episode karena thumbnail selesai.

Periksa `python tools/studio.py cek-thumbnail ID` untuk metadata, lokasi, ekstensi, header dimensi, rasio dan ukuran. Periksa decode gambar dan keterbacaan secara visual juga. Jika salinan lengkap tersedia, jalankan `python tools/studio.py inventaris ID` dan `python tools/studio.py cek ID`; jangan menutupi perubahan tak disengaja pada media atau hash lama. Jika tidak lengkap, pertahankan hash berkas tak disentuh dan nyatakan batas validasi. Publikasikan ke remote hanya dengan izin spesifik pengguna dan jangan ikut mengunggah capture referensi atau kandidat yang tidak diminta.
