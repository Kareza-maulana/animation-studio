---
name: sutradara-visual
description: "Terjemahkan beat menjadi shot dan gerak karakter. Gunakan untuk storyboard, animatic, blocking, kamera, pencahayaan, uji render dan review sinematik."
---

# Penyutradaraan Visual

Baca AGENTS.md di akar proyek, metadata episode dan versi acuan seri yang ditunjuk. Kerjakan hanya tahap yang diminta. Gunakan jalur relatif dari akar proyek.

## Satu perubahan utama per shot

1. Baca tujuan beat dan cue suara. Isi 05-penyutradaraan/shot.csv. Waktu memakai frame inklusif mulai 1. Tentukan apa yang berubah di frame terakhir, posisi kamera, fokus, gerak, aktor, aset, cahaya dan alasan cut.
2. Beri orientasi lokasi sebelum detail jika geografi menentukan bahaya. Mendekat saat ada bukti, tahan untuk membiarkan penonton menemukannya, potong ke reaksi ketika maknanya berubah. Sisakan ruang pandang. Jaga sumbu interaksi dan arah langkah. Perpindahan lokasi antarpotongan perlu jangkar yang terlihat.
3. Untuk tokoh kotak, awali gerak dengan mata → putaran kepala → bahu → pemindahan berat. Rancang antisipasi, aksi, lalu pemulihan. Kaki menapak tanpa meluncur. Saat dialog dibacakan, pusat aksi pindah ke pembicara. Uji arah pandangan pendengar. Gunakan pose mulut sesuai vokal penting, lalu kembali netral.
4. Beri tangan dan properti satu titik kontak bersama. Periksa beberapa frame di kedua sisi serah terima, termasuk benturan, penetrasi dan perubahan kecepatan. Saat mengubah kamera, cek apakah tiang, dedaunan, subtitle atau bokeh menutupi petunjuk.
5. Uji warna pada tiga gambar kunci, yaitu lokasi luas, detail petunjuk, wajah. Pakai warna hangat untuk rasa aman dan dingin ketika ketidakpastian tumbuh bila cocok dengan cerita. Jaga warna lokal dan mata tetap terbaca. Gunakan shadow map untuk kontak, kabut untuk jarak, pantulan bidang untuk air dan grading setelah cahaya dasar benar.
6. Untuk eksperimen Three.js, simpan scene, geometri, tekstur, seed, modul shader dan versi dependensi. Untuk Blender simpan scene, kamera, marker, media terkait dan versi. Pastikan hasil offline dibandingkan dengan pratinjau pada frame yang sama.

## Batas hasil

Untuk storyboard, berhenti di shot list dan keyframe yang diminta. Untuk render, uji batas cut dan pose penting sebelum batch. Verifikasi durasi, jumlah frame, audio, subtitle dan decode utuh. Laporkan kekurangan yang terlihat. Simpan uji di 07-pilot, master episode di 08-final setelah review.
