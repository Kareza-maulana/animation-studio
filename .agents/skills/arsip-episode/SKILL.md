---
name: arsip-episode
description: "Buka episode baru, periksa kesinambungan dan arsip. Gunakan untuk penamaan versi, penyimpanan komponen, pemeriksaan kelengkapan dan penyerahan hasil produksi."
---

# Arsip dan Kontinuitas

Baca AGENTS.md di akar proyek, metadata episode dan versi acuan seri yang ditunjuk. Kerjakan hanya tahap yang diminta. Gunakan jalur relatif dari akar proyek.

## Siklus episode

1. Tentukan ID episode dan versi gaya. Jalankan python tools/studio.py baru EP002-judul-singkat "Judul" --gaya v1 dengan ID yang belum terpakai. Untuk melanjutkan episode, baca episode.json yang sudah ada. Jangan menyalin status selesai, VO lama atau tokoh khusus episode pertama ke episode berikut.
2. Catat perubahan di 09-review. Simpan varian sebagai revisi baru. Tetapkan sumber, versi, pemilik aset, status persetujuan dan hasil pemeriksaan per lingkup. Jika dua referensi berbeda, pertahankan versi yang ditunjuk episode sampai ada keputusan baru.
3. Jalankan python tools/studio.py cek ID untuk struktur, jalur, acuan dan rentang frame. Saat menutup tahap, jalankan inventaris ID dan periksa perubahan daftar berkas serta hash. Jangan menyegarkan inventaris hanya untuk menghilangkan peringatan perubahan.
4. Periksa naskah, VO, ambience, SFX, aset, scene sumber, subtitle, mix dan hasil review. Bedakan pilot dengan hasil penuh. Untuk master lengkap, isi final di episode.json sesuai templates/final.md dan jalankan cek ID --final. Putar bagian yang berisiko, termasuk perpindahan lokasi dan akhir audio. Hasil otomatis tidak menggantikan persetujuan editorial.
5. Sebelum mengirim ke remote, cek visibilitas, izin aset, isi yang akan dikirim dan riwayat. Hindari rahasia, token, bahan referensi pihak lain dan file cache. Jangan mengirim riwayat privat ke repo publik hanya karena isi di commit terakhir tampak bersih. Jangan menimpa riwayat remote.

## Laporan

Kembalikan lokasi episode, versi acuan, yang siap, yang masih kosong, anomali dan keputusan berikutnya. Pisahkan status disimpan lokal, berhasil dikirim dan terverifikasi di remote. Jangan mengasumsikan seluruh episode selesai dari durasi pilot.
