# Pulau Terpencil · Film lengkap

**Aku Terjebak di Pulau Terpencil Bersama Psikopat**
EP001 · versi film 1 · 13 menit 26 detik · 1920 × 1080 · 24 fps · 16:9

[Sinopsis](Sinopsis.md) · [Storyboard](Storyboard.pdf) · [Peta 84 adegan](Adegan.csv) · [Pemeriksaan](Pemeriksaan.md)

![Damar memutar rekaman tamu sebelumnya](Monitor.jpg)

## Menonton MP4

[38 bagian video](bagian/) · [Ukuran dan checksum](bagian.json) · [Penyambung](Susun.py)

Film dibagi per 24 MiB agar unggahan yang terputus bisa dilanjutkan. Bagian terakhir lebih kecil. Semuanya disimpan di Git LFS. Dari clone Git, jalankan perintah berikut di akar repo dengan Git LFS dan Python 3.10 atau lebih baru. Pastikan ada ruang tambahan sekitar 950 MB untuk MP4 yang disatukan.

~~~sh
git lfs pull --include="episodes/EP001-pulau-misterius/08-final/pulau-terpencil-v1/**"
python episodes/EP001-pulau-misterius/08-final/pulau-terpencil-v1/Susun.py
~~~

Hasilnya **Pulau-Terpencil-1080p.mp4** di samping Putar.html. Skrip memeriksa SHA-256 tiap bagian dan hasil utuh, mempertahankan file yang sudah ada dan tidak melakukan encoding ulang. Opsi **--cek** memeriksa paket tanpa menulis video. Jika ZIP dari GitHub hanya memuat penunjuk LFS, gunakan clone dengan Git LFS.

## Menonton versi Three.js

Untuk pemutaran langsung dari proyek, buka [Putar.html](Putar.html) di Chrome atau Edge dari salinan lokal bersama folder `film` dan `Suara`. Audio pemutar dan stem efek disimpan melalui Git LFS. Lakukan clone dengan Git LFS lalu jalankan `git lfs pull` apabila berkas suara hanya berisi penunjuk teks. Gunakan spasi untuk jeda, panah untuk melompat lima detik dan F untuk layar penuh. Opsi Rig karakter menampilkan sendi. Turunkan resolusi pratinjau jika kompilasi shader tersendat. Pilihan suara mengganti narasi saja dan narasi dengan SFX.

## Membangun ulang

Dari folder paket ini, salin ke ruang kerja di luar arsip jika ingin bereksperimen. Gunakan Node.js, npm dan Google Chrome. Untuk ekspor gunakan FFmpeg di PATH atau variabel FFMPEG berisi jalur executable. Sediakan ruang untuk stream sementara dan MP4.

```sh
cd film
npm install --no-package-lock
npm run build
npm run render
```

Build memperbarui pulau.js. Ekspor memakai Chrome headless dengan WebCodecs H.264 dan membuat direktori render baru. Gunakan WIDTH bernilai 960 atau 1280 untuk uji. Bawaan 1920. `npm run rig` mengekspor delapan GLB dasar termasuk dua keadaan Bima. Akting final per adegan dijalankan di Three.js.

| Bidang | Berkas di film |
|---|---|
| Waktu dan audio | cuts.json, bab.txt, Narasi.wav, volume.json |
| Pengarah dan kamera | director.js, lens.js, arrival.js, clues.js, captivity.js, escape.js |
| Rig dan kontak | cast.js, contact.js, export-rig.js |
| Set, bahan, cahaya, grading | core.js, island.js, rooms.js, render.js |
| Properti dan rekaman | ponsel.js, foto-resor.json, props-cell.js, rekaman.js |
| Pemutar dan ekspor | main.js, encoder.js, produksi.cjs, package.json, THREE-LICENSE.txt |

Folder Suara menyimpan mix AAC stereo, stem efek terpisah dalam FLAC lossless, cue per aksi, kredit dan sumber. Lihat [catatan suara](Suara/Catatan tata suara.md). Jangan menumpuk efek di atas mix jadi.

## Titik tinjau

| Waktu | Perubahan dari rancangan awal |
|---|---|
| 00:09,54 | Wajah Aku dan pengambilan dari balik bahu. HP memperlihatkan resor dan honor untuk dua hari |
| 04:07,19 | Di dermaga, Aku mengangkat HP dengan satu tangan lalu memeriksa sinyal |
| 07:58,61 | Dua pengunjung terdahulu bergerak di monitor, dari menggedor pintu hingga memohon |
| 08:13,43 | Rekaman tetap berjalan di latar saat Damar bicara |
| 09:19,79 | Damar masuk membawa koper dan suntikan. Perhatikan perpindahan benda dalam pergulatan |
| 12:14 | Tangan yang terulur muncul kembali di penutup |

Storyboard adalah acuan produksi. Film memakai detail dan framing revisi terakhir. [Naskah V2](../../02-naskah/narasi-v2.md) merupakan dokumen pengembangan. VO aktual dan peta waktu paket ini menjadi patokan sinkron. Pilot 30 fps dan subtitle pilot tetap terpisah.
