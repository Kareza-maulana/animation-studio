# Pulau Terpencil · Tata suara

Film lengkap dan pemutar Three.js memakai campuran stereo yang sama. Pilih **Narasi saja** di pemutar untuk membandingkan pada posisi saat ini. Simpan folder `film` dan `Suara` di samping HTML.

## Berkas audio

- **Campuran.m4a** memuat narasi dan efek dalam AAC stereo 48 kHz. Berkas ini juga dipakai pemutar.
- **Efek-suara.flac** memuat efek saja dalam FLAC lossless stereo 48 kHz, 16 bit. Letakkan dari 00:00.000 bersama narasi asli jika ingin mencampur ulang. Jangan menumpuknya di atas film final.
- **Penempatan efek.csv** mencatat waktu aksi, waktu aktual klip, arah stereo dan sumber. Satu aksi dapat memiliki beberapa lapisan. Waktu aksi menunjukkan momen acuan dalam film.
- **Sumber rekaman.csv** menghubungkan setiap kode dengan judul rekaman dan halaman sumber.

## Pilihan tata suara

Ombak, angin, mesin perahu, dan burung berubah sesuai jarak kamera ke pantai. Suara dari luar dibuat lebih redup di dalam bangunan. Dengung listrik dibatasi pada adegan yang memperlihatkan sumbernya. Suara di sela percakapan dibiarkan tipis agar penonton dapat mengikuti narator.

Fase kaki dari rig menentukan waktu pijakan. Bunyi pada tanah, ubin, lantai kayu, dan papan dermaga memakai rekaman berbeda. Pijakan yang persis bersamaan dapat berbagi satu bunyi. Sejumlah langkah di lorong terdengar sebelum Damar terlihat.

Pada 05:15, suasana mereda ketika rekaman Aditya berhenti. Saat gambar menggelap sekitar 06:38, suara ruangan juga menghilang sesaat. Klakson pada 11:59 menandai kapal yang menjawab. Narasi dan teriakan tetap berasal dari rekaman asli. Tidak ada musik tambahan.

Suara benda kecil memakai teknik foley. Dua kontak plastik dan satu dentik ringan mengikuti jatuh dan pantulan suntikan pada 10:31.075 dan 10:31.164. Gesekan pakaian dan langkah yang bergeser menghubungkan kontak tubuh selama pergulatan.

## Pengukuran akhir

- Film berdurasi 13 menit 26 detik dengan 19.340 bingkai gambar dan 14 bab. Setelah revisi visual adegan 02 dan 28, pemeriksaan SHA-256 memastikan seluruh 37.774 paket audio AAC sama dengan campuran sebelumnya.
- Campuran AAC dalam MP4 terukur -16.7 LUFS terintegrasi, rentang 7.0 LU, dan puncak sejati -1.8 dBTP.
- Ada 620 penempatan dari 91 rekaman. Sebanyak 78 di antaranya lapisan suasana. Seluruh 265 kontak rig terwakili dalam toleransi 40 milidetik.
- Seluruh 317 momen yang diperiksa memiliki efek pendamping. Dari 503 bunyi yang dapat diukur secara terpisah, 501 lolos toleransi waktu otomatis. Awal klakson terukur 49 milidetik sesudah titik masuknya, saat kedua tokoh mulai menoleh. Gelombang terakhir mulai terdengar 30 milidetik sebelum titik acuan. Keduanya dibiarkan muncul bertahap.
- Penyesuaian level mengikuti narasi. Bagian efek yang bertumpang tindih dengan suku kata diredam secara lokal, terutama pada rentang 250 hingga 3.800 Hz.

## Empat tahap pemeriksaan

1. Menyesuaikan waktu kontak dari rekaman dengan gerakan pada film dan memeriksa rentang level awal.
2. Memvariasikan langkah dan gesekan kain, memperjelas rana kamera, serta menyeimbangkan tarikan kursi.
3. Memeriksa benturan frekuensi dengan suara narator dan meredam benturan yang menutupi suku kata pelan.
4. Memendekkan benturan kedua pada 10:05, menata bunyi jatuh di dermaga, dan menyelaraskan gelombang penutup dengan gerakan kamera.

Angka berikut berasal dari pemeriksaan otomatis real-sfx. Penilaian variasi mengecualikan bunyi berulang yang berasal dari objek fisik yang sama. Nilai jarak antarefek mengabaikan lapisan suasana yang terus bermain. Skor ini membantu pemeriksaan teknis dan belum mewakili penilaian artistik pendengar.

| Aspek | Skor dari 10 |
|---|---:|
| Pembuka | 10.0 |
| Sinkronisasi | 10.0 |
| Cakupan aksi | 10.0 |
| Jarak antarefek | 8.1 |
| Variasi rekaman | 8.3 |
| Rentang level efek | 10.0 |
| Cadangan level efek | 10.0 |
| Keterdengaran efek | 10.0 |
| Kompatibilitas mono | 10.0 |
| Kejelasan ucapan | 10.0 |
| Tumpang tindih bas | 10.0 |

## Lima titik untuk pemeriksaan dengan telinga

- **00:00.46** Apakah embusan angin pembuka cukup terasa di bawah kalimat pertama?
- **07:49.11** Apakah bunyi engsel terasa berasal dari balik pintu?
- **10:05.07** Apakah jatuhnya tubuh terasa tepat saat menyentuh lantai?
- **10:31.08** Apakah dentik suntikan terdengar seperti benda ringan di ubin?
- **11:59.12** Apakah klakson kapal tetap jelas bersama narasi pada pengeras suara kecil?

## Sumber

Rekaman oleh Joseph Sardin dari [BigSoundBank](https://bigsoundbank.com/), berlisensi [CC0](https://bigsoundbank.com/licenses.html). Beberapa rekaman kontak tubuh juga mencantumkan kontribusi Kellian F. dan Yoann B. Setiap sumber dipotong dan disesuaikan untuk adegan. Narasi berasal dari proyek Pulau Terpencil.
