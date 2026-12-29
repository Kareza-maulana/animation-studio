---
name: arahan-suara
description: "Siapkan performa satu narator dan lapisan audio. Gunakan saat menyiapkan VO, potongan dialog, cue, jeda, efek, subtitle, dan pemeriksaan sinkronisasi."
---

# Arahan Suara

Baca AGENTS.md di akar proyek, metadata episode dan versi acuan seri yang ditunjuk. Kerjakan hanya tahap yang diminta. Gunakan jalur relatif dari akar proyek.

## Dari kalimat ke audio

1. Cocokkan lingkup pilot atau episode penuh dengan naskah yang ditunjuk. Buat salinan bersih untuk pembacaan. Tag emosi, label pembicara dan instruksi kamera harus tetap di lembar pengarahan. Kaitkan baris ke beat dan pembicara.
2. Gunakan satu narator Indonesia. Jaga warna suara tokoh utama, bedakan lawan bicara lewat jeda, tekanan, jarak suara dan tempo. Uji satu kalimat netral, satu terdesak, satu lega. Gunakan referensi suara hanya sesuai izin. Jangan mengganti suara permanen jika profil sumber tidak tersedia tanpa menandai perbedaan.
3. Catat take mentah, titik masuk dan keluar, potongan terpilih dan posisi di timeline. Jika ada jarak hening, tentukan suara apa yang mengambil alih informasi. Pertahankan ekor napas dan jangan memotong suku kata. Siapkan lapisan VO, ambience dan SFX dengan waktu nol dan durasi sama.
4. Turunkan ambience saat petunjuk bunyi penting muncul. Periksa keterbacaan dialog di speaker kecil dan headphone. Jangan menambahkan musik jika belum dibutuhkan. Jaga materi sumber terpisah dari master.
5. Buat subtitle dari ucapan aktual. Periksa awal dan akhir setiap cue, baris pendek, jeda yang sengaja kosong, teks yang menutupi aksi, dan ekspor tanpa tag teknis. Periksa sinkron di awal, tengah, akhir. Hitung frame pertama dari waktu t sebagai floor(t × fps) + 1.

## Hasil

Gunakan 04-audio/<lingkup>/ untuk sumber, potongan, stem, campuran dan catatan. Simpan teks dan SRT di 02-naskah. Cantumkan bagian yang belum direkam. Jika diminta pengarahan saja, hasilkan cue tanpa menciptakan atau menyimpan profil suara baru.
