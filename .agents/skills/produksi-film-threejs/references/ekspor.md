# Render, verifikasi dan arsip

## Kunci waktu

Simpan cuts.json sebagai array angka detik mulai 0 dan berakhir pada durasi suara. Setiap adegan menempati interval mulai inklusif sampai akhir eksklusif. Untuk fps F, render frame i pada i/F. Indeks pertama adegan ialah ceil(mulai × F). Batas akhir ialah ceil(akhir × F), tanpa menyertakannya. Di shot.csv studio, gunakan indeks pertama ditambah satu dan batas akhir apa adanya. Jangan membulatkan durasi setiap potongan secara terpisah. Pada 24 fps, waktu 473,52–508,26 memberi rentang [11365,12199), sebanyak 834 frame.

Dari akar proyek, gunakan alat ini untuk membuat peta frame. Ganti jalur dan nilai dengan episode yang diperiksa. CSV keluarannya hanya peta waktu, lengkapi keputusan kamera dan ID aset secara terpisah.

```sh
python .agents/skills/produksi-film-threejs/scripts/periksa.py film/cuts.json --fps 24 --csv peta.csv
python .agents/skills/produksi-film-threejs/scripts/periksa.py film/cuts.json --fps 24 --video hasil.mp4 --ukuran 1920x1080 --bab 14 --decode
```

Perintah pertama menolak menimpa CSV. Pemeriksaan kedua membutuhkan ffprobe dan ffmpeg. Alat mengasumsikan MP4 dengan satu paket per frame video, menguji durasi dengan toleransi satu frame dan melaporkan karakter audio. Bandingkan kanal dan sample rate dengan brief. Cocokkan batas bab dan isi gambar secara terpisah.

## Ekspor

- Pastikan semua aset lokal dapat dibaca dari checkout bersih. Kompilasi shader dan coba beberapa frame tersulit. Uji seek maju, mundur, kembali ke waktu sama. Bandingkan hasil terhadap putar urut. Periksa pemutar pada rasio akhir, resolusi kecil serta pergantian mix bila tersedia.
- Render ke ukuran target pada renderer dan render target, tanpa mengandalkan CSS. Pada WebCodecs, uji dukungan codec, buat VideoFrame dengan timestamp mikrodetik dari indeks absolut, keluarkan keyframe pada batas segmen, tutup frame setelah encode dan flush sebelum berhenti. Batasi antrean. Simpan log rentang dan nomor frame terakhir yang benar-benar tertulis.
- Perkirakan ruang dari bitrate × durasi / 8, tambahkan audio, segmen sementara, master dan ruang kerja sistem. Jika render harus dilanjutkan, verifikasi jumlah frame tersimpan dan mulai tepat di indeks selanjutnya. Jangan menimpa versi lama. Gabungkan stream hanya bila parameter codec, resolusi, fps, ruang warna dan batas keyframe cocok. Jika format berubah, render ulang dari adegan sumber.
- Contoh berikut untuk H.264 Annex B berurutan tanpa B-frame pada 24 fps dan AAC sinkron dari detik nol. Pilih timescale yang juga mewakili waktu tiap frame secara tepat untuk fps lain. Hindari memotong audio dengan opsi yang menutupi perbedaan durasi.

```sh
ffmpeg -n -framerate 24 -f h264 -i film.h264 -i Campuran.m4a -f ffmetadata -i bab.txt -map 0:v:0 -map 1:a:0 -map_metadata 2 -map_chapters 2 -c copy -video_track_timescale 24 -metadata:s:a:0 language=ind -movflags +faststart hasil.mp4
ffmpeg -v error -i hasil.mp4 -map 0:a:0 -c copy -f hash -hash sha256 -
```

## Pemeriksaan dan penyerahan

Bandingkan hash payload AAC dengan sumber saat memakai stream copy. Tinjau gambar sebelum dan sesudah tiap sambungan, awal, klimaks, akhir, tulisan dan pose kontak. Putar cuplikan dengan suara pada kecepatan asli. Periksa bahwa kamera tidak menyembunyikan yang disebut narator. Pastikan decode utuh berhasil. Verifikasi versi HTML dan MP4 menampilkan aksi yang sama.

Simpan naskah terkait, sinopsis, storyboard, proyek yang dapat dibangun ulang, versi dependensi, daftar cue dan sumber, VO, stem, mix, video final, spesifikasi dan checksum. Gunakan subfolder versi di 08-final, pertahankan pilot dan master lama. Simpan cache dan node_modules terpisah. Bila memakai Git LFS, uji materialisasi atau verifikasi ketersediaan objek jarak jauh sebelum menyerahkan tautan. Perbarui episode.json dan inventaris, jalankan cek studio. Jangan menyamakan keberhasilan encode dengan persetujuan kreatif atau izin rilis.
