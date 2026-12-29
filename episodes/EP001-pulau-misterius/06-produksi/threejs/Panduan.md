# Aku Terjebak di Pulau Misterius Bersama Psikopat

Pilot Three.js • 22 detik • 30 fps • sembilan shot • audio bahasa Indonesia

## Putar tanpa instalasi

Ekstrak ZIP, lalu buka **Putar.html** di browser modern yang mendukung WebGL 2. File memuat pustaka Three.js, gerak, model, tekstur prosedural, audio, dan teks secara lokal. Tunggu sampai tombol Putar aktif.

- Pilih shot dari daftar atau geser penunjuk waktu. Saat fokus ada di area video, Spasi memutar atau menjeda dan tombol panah kiri atau kanan menggeser satu frame.
- Atur kualitas dari 720p ke 540p atau 360p bila perangkat kesulitan. Pemutar memakai waktu audio dan bisa melewati frame jika render terlambat. MP4 berisi semua 660 frame.
- Hilangkan centang Teks untuk melihat komposisi tanpa subtitle.

## Momen yang bisa diperiksa

| Frame | Mulai | Adegan |
|---|---|---|
| 1–120 | 0,00 dtk | Perahu, jejak buih dan pantulan pulau di cahaya senja |
| 121–196 | 4,00 dtk | Kamera mendekati resor lama |
| 197–276 | 6,53 dtk | Pergerakan papan dan bayangan di balik jendela |
| 277–372 | 9,20 dtk | Reaksi tokoh utama |
| 373–459 | 12,40 dtk | Perkenalan dengan Damar |
| 460–505 | 15,30 dtk | Langkah di dermaga |
| 506–554 | 16,83 dtk | Tas terlepas dan ditangkap |
| 555–629 | 18,47 dtk | Dialog Damar |
| 630–660 | 20,97 dtk | Reaksi lega |

## Menyunting

**Putar.html** adalah salinan mandiri. Untuk mengubah film, edit berkas sumber, lalu gunakan server lokal dari folder ini dengan `python -m http.server 8000 --bind 127.0.0.1`. Buka http://127.0.0.1:8000/ untuk memeriksa hasilnya. Jalankan `python bundle.py` untuk membangun ulang Putar.html setelah penyuntingan.

| Berkas | Isi |
|---|---|
| film.js dan index.html | Kontrol pemutar dan urutan render WebGL |
| scene.js | Kamera, lensa, target bayangan dan transformasi per frame. Blok frame 121–276 mengarahkan kamera ke jendela. |
| world.js | Bahan, geometri tambahan, pola sebaran, dan generator peta tekstur. Angka seed menjaga hasil konsisten. |
| shaders.js | Shader permukaan, atmosfer, laut, dan pengolahan warna. Variabel grade menguatkan warna dingin di resor. |
| scene.json, mesh.bin, anim.bin | Daftar objek, geometri, gerak, kamera, dan fokus yang ditransfer dari pilot sebelumnya. Semua transformasi disimpan per frame. |
| Pilot_Mix.wav dan Pilot.srt | Narasi sintetis, ambience, efek suara, dan subtitle pilot awal |
| package/build | Three.js r171 dan lisensi MIT di folder package |
| Pulau_Misterius.blend dan export.py | Sumber gerakan tokoh dan kamera awal. Blender hanya diperlukan untuk mengubah gerak sumber. |

Untuk memperbarui gerak dari file Blender, kerjakan di salinan folder ini. Perintah berikut menimpa tiga berkas data. Jalankan dari folder proyek dengan Blender 4.3.2.

```sh
blender -b Pulau_Misterius.blend -P export.py
```

Ekspor mengasumsikan 660 frame, geometri dasar tetap, satu warna per mesh dan nama objek asli. Pertahankan urutan objek jika mengubah animasi. Titik asal jejak buih mengikuti matriks lambung kapal. Latar dan efek yang ditambahkan oleh Three.js hanya tampil di pemutar dan MP4.

## Render ulang MP4 di Linux

Siapkan Node.js, Python 3 dengan numpy, moderngl dan glcontext, driver OpenGL dengan EGL, Bash, FFmpeg dengan libass serta libx264, font Open Sans ExtraBold dan sekitar 3,5 GB ruang kosong. Salin hasil terdahulu ke lokasi lain sebelum memulai.

```sh
python -m pip install numpy moderngl glcontext
bash batch.sh
bash encode.sh
```

Node mengeksekusi scene Three.js yang sama dengan pemutar. offline.mjs menyimpan geometri Three.js, instance, tekstur, kamera dan shader GLSL ke cache. render.py menjalankan perintah gambar melalui OpenGL di luar browser. Driver pengujian memakai Mesa llvmpipe. Render dikerjakan pada 1600 × 900, kemudian diturunkan ke 1280 × 720 untuk memperhalus tepi geometri. encode.sh menambahkan transisi masuk dan keluar, teks dan audio. Pemutar menggambar secara langsung sehingga ketajaman tepi dan tampilan teks bisa sedikit berbeda.

Untuk memperbarui beberapa frame saja, jalankan `node offline.mjs` lalu misalnya `WIDTH=1600 python render.py 197-276`. Pastikan seluruh folder out memuat frame dengan ukuran yang sama sebelum encoding. Jika ingin MP4 tanpa teks, hapus bagian filter subtitles beserta force_style di encode.sh.

## Pendekatan visual

- Karakter mempertahankan wajah bulat ekspresif dan bentuk tubuh kotak. Detail material lebih kuat pada lingkungan agar wajah tetap mudah dibaca.
- Sirih, semak, paku dan genteng digambar dengan InstancedMesh. Geometri daun dibuat dari titik dan segitiga. Tekstur berulang mengemas normal, variasi warna, serta roughness. Noda dan keausan ditambahkan sesuai jenis permukaan.
- Model cahaya memakai pendekatan PBR dengan distribusi GGX, Fresnel Schlick, roughness dan metalness. Bayangan arah memakai peta kedalaman 2048 × 2048, ditambah peredupan kontak di ruang layar.
- Laut memakai kamera pantul pada bidang Z = 0 untuk shot yang menampilkan air. Normal bergerak mendistorsi pantulan. Buih mengikuti posisi kapal.
- Langit memakai awan prosedural, kabut menurut jarak dan ketinggian, serta pendekatan hamburan cahaya terarah di sekitar matahari. Warna senja beralih ke bayangan biru kehijauan saat kamera mendekati jendela. Fokus lensa dan vignette diterapkan setelah render.
- Pencahayaan dan atmosfer merupakan pendekatan artistik waktu nyata. Air memakai bidang reflektif dengan normal bergerak. Mulut memakai pose ekspresi yang sudah dianimasikan pada pilot awal.
