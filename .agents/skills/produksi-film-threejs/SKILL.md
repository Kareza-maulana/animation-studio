---
name: produksi-film-threejs
description: "Produksi atau revisi film animasi 3D bernarasi dengan Three.js dari brief, storyboard dan VO sampai MP4. Gunakan untuk menyutradarai adegan, membangun set dan properti, merancang rig, akting dan kamera, mengolah warna, membuat SFX serta memeriksa render."
---

# Produksi film animasi Three.js

Baca AGENTS.md, brief terakhir, episode.json, gaya seri yang dipilih, dan materi nyata episode. Kerjakan tahap yang diminta. Pada produksi penuh, lanjutkan sampai hasil bisa diputar, diperiksa dan diarsipkan. Pada revisi lokal, pertahankan keputusan yang telah disetujui, termasuk titik potong, rasio atau mix bila tidak terdampak.

## Tetapkan acuan

- Jika mulai dari premis, tentukan sudut pandang, keinginan tokoh, halangan, pilihan dan akibatnya. Susun beat, petunjuk dan pengungkapan. Uji baca dialog per pemeran, bedakan arahan performa dan teks yang diucapkan. Gunakan skill penulisan seri bila perlu.
- Jika VO sudah tersedia, dengarkan dan ukur rekaman yang dipakai. Tandai waktu kata kunci, jeda, perubahan emosi dan dialog. Perbedaan dari draf lama dicatat. Saat memperbaiki instruksi yang ikut terbaca, simpan sumber asli dan jaga panjang interval bila gambar sudah terkunci.
- Catat versi, resolusi, fps, durasi, bahasa, sumber dan status izin. Tentukan keluaran untuk tahap ini. Gunakan ukuran yang diminta saat merender. Contoh EP001 memakai 1920 × 1080, 16:9, 24 fps, audio stereo 48 kHz. Ikuti format episode aktif.
- Untuk contoh kerja, lihat [paket EP001](../../../episodes/EP001-pulau-misterius/08-final/pulau-terpencil-v1/README.md). Gunakan pola gerak dan metode validasinya. Ganti tokoh, palette, peristiwa, audio dan batas waktu sesuai cerita baru.

## Alur produksi

1. **Storyboard dan penyutradaraan.** Baca [panduan shot](references/penyutradaraan.md). Pecah beat ke perubahan yang terlihat. Sinkronkan animatic dengan VO, periksa geografi, bukti dalam frame, arah pandang dan motivasi kamera. Uji satu adegan teknik tersulit sebelum menggandakan set.
2. **Set, karakter dan akting.** Baca [panduan Three.js](references/threejs.md). Gunakan turnaround yang dipilih, ukur proporsi, buat denah, susun kelompok sendi dan pose berdasarkan waktu. Uji pusat berat, kontak dan ekspresi dari kamera film. Lengkapi material, pencahayaan dan grading setelah blocking terbaca.
3. **Suara.** Baca [panduan tata suara](references/suara.md). Turunkan cue dari aksi terakhir di layar. Bangun ambience, foley, efek kejadian dan transisi, dengarkan bersama narasi, simpan stem dan daftar sumber. Hindari mengganti audio yang sudah disetujui pada revisi gambar saja.
4. **Render dan penyerahan.** Baca [panduan ekspor](references/ekspor.md). Uji pemutar, render pada jam frame tetap, periksa potongan dan kualitas audio, lalu validasi file jadi. Tautkan proyek, sinopsis, master dan catatan keputusan ke episode. Pisahkan status teknis dan persetujuan pemilik film.

## Menangani revisi

Petakan permintaan ke kalimat VO, waktu, karakter, properti dan dependensi. Contoh ketika properti luput dari gambar, periksa posisi dunia, orientasi, oklusi, fokus, durasi baca dan siapa yang memegangnya. Saat pengguna sudah menyukai rig, koreksi lintasan pose, tahap aksen dan reaksi dahulu. Saat VO berubah panjang, hitung ulang semua cue berikutnya, subtitle, bab dan total frame.

Bandingkan frame sebelum, saat dan sesudah perubahan. Putar dengan suara, tanpa suara, lalu lompat mundur. Laporkan waktu yang mudah ditinjau, lokasi hasil, pemeriksaan yang benar-benar dijalankan dan kekurangan tersisa. Jangan memublikasikan hasil secara eksternal tanpa mandat untuk tujuan tersebut.
