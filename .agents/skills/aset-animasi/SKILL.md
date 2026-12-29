---
name: aset-animasi
description: "Turunkan kebutuhan shot menjadi daftar aset dan variasi. Gunakan saat membuat properti, lingkungan, palet, referensi material, prompt visual atau pemeriksaan kontinuitas."
---

# Aset Animasi

Baca AGENTS.md di akar proyek, metadata episode dan versi acuan seri yang ditunjuk. Kerjakan hanya tahap yang diminta. Gunakan jalur relatif dari akar proyek.

## Kerjakan dari naskah dan shot

- Tandai orang, tempat, kendaraan, properti, suara dan efek yang memengaruhi tindakan. Bedakan objek yang hanya disebut, yang perlu siluet, dan yang harus tahan close-up. Cari ID serupa di seri dan arsip, lalu gunakan ulang jika desain dan hak penggunaan cocok.
- Isi 03-aset/aset.csv. Satu objek dengan dua pemilik atau kondisi tetap memakai ID stabil dan catatan keadaan per shot. Bedakan konsep, dibuat, terintegrasi di scene, lolos review dan disetujui. Jangan menjanjikan model 3D terpisah bila aset hanya ada di file scene.
- Untuk properti genggam tentukan ukuran relatif terhadap tangan, titik genggam dan pivot. Catat siapa yang terakhir menyentuhnya, tangan mana, orientasi tali atau gagang dan posisi setelah perpindahan. Uji kontak dengan tiga pose sebelum, saat, sesudah.
- Untuk set, gambar denah sederhana, arah masuk dan keluar, sumber cahaya, skala karakter dan letak penanda yang akan dibayar. Tentukan apa yang terbaca oleh penonton dan apa yang terhalang. Letakkan detail berulang jauh dari fokus cerita.
- Instruksi pembuatan gambar memuat ID dan versi referensi, fungsi, bentuk, proporsi, palet di cahaya netral, material, kondisi, sudut, latar, batas yang tidak boleh berubah. Pisahkan aset netral dan uji material di pencahayaan adegan. Catat seed hanya jika benar-benar ada.
- Untuk objek berulang, gunakan instance jika geometri sama. Atur variasi ukuran atau rotasi dengan seed tercatat. Pilih frekuensi serat, noda, normal dan roughness sesuai skala kamera. Jangan memberi semua bahan tingkat kilap dan keausan yang sama.

## Hasil

Simpan desain, sumber yang boleh digunakan dan catatan integrasi di 03-aset. Isi ID shot, ketergantungan dan jalur sumber. Tinjau warna, skala, arah, kepemilikan, keterbacaan petunjuk serta asal berkas sebelum mengarsip. Untuk permintaan daftar saja, hentikan pada inventaris.
