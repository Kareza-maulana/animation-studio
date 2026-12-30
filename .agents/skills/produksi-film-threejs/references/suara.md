# Narasi, ambience, foley dan campuran

## Bangun sesi

Tetapkan waktu nol yang sama untuk VO, gambar, stem dan cue. Simpan take asli. Tandai nama penutur, perubahan intensitas, napas, jeda yang dipertahankan, kalimat tumpang tindih dan ruang kosong yang disengaja. Bila membuat VO, beri arahan per kalimat dengan tujuan, tempo, pelafalan nama dan titik berhenti. Cek hasil dengan telinga sebelum mengunci cut. Pisahkan cue akting dari teks yang dibaca. Buat subtitle dari ucapan aktual bila diminta. Pilih panjang baris dan posisi yang menghindari wajah serta bukti.

Buat cue sheet dengan kolom waktu aksi, awal dan akhir klip, bab, ID adegan, tokoh, kejadian, layer, sumber, offset sumber, laju, level dan pan. Pilih suara berdasarkan jarak, bahan dan ruang. Catat sumber, kreator, tautan, hak pakai dan batas distribusi. Gunakan rekaman tersedia atau buat foley sendiri. Untuk suara yang dihasilkan, simpan deskripsi dan versi. Dengarkan sumber utuh dan buang ucapan asing yang bocor.

## Lapisan

| Lapisan | Cara mengarahkan |
|---|---|
| Ruang | Pilih dasar panjang untuk tiap lokasi. Laut jauh di halaman, air di bawah papan dermaga, angin terbuka, burung sporadis, dengung sempit di ruang tahanan. Silangkan ekor ambience saat pindah ruang. Gunakan filter dan level untuk menempatkan suara di balik dinding |
| Kaki dan kain | Catat fase turun tumit dan perubahan kecepatan kaki. Selaraskan transien pada kontak, potong bagian hening di awal sampel. Pisahkan papan, lantai, pasir dan beban tokoh. Variasikan sampel dan pitch secara terbatas, beri ruang pada napas |
| Properti | Pintu mempunyai kait, gerak engsel, lalu daun pintu berhenti. Letakkan ketiganya pada peristiwa berbeda. Tas, klik kamera, getar HP dan benda kecil yang jatuh harus terdengar seperti materialnya |
| Pergulatan | Susun gesekan, perpindahan beban, benturan singkat dan ekor ruangan. Sisakan hening setelah aksen. Hindari benturan ganda pada satu kontak. Turunkan detail yang menutupi kata penting |
| Perspektif | Gunakan proyeksi posisi ke layar untuk pan ringan. Saring sumber jauh, sesuaikan ekor saat kamera berubah lokasi. Pertahankan dialog jelas di tengah. Tentukan apakah video dalam monitor perlu terdengar sesuai arahan |

Untuk kaki, evaluasi transform dunia titik telapak di setiap frame setelah IK. Tandai interval kecepatan rendah di dekat bidang pijak seusai fase ayun. Pilih satu onset saat mendarat lalu dengarkan dan koreksi manual. Untuk pergulatan, cek jarak pasangan sendi atau benda, arah gerak dan titik terdekat. Abaikan peristiwa palsu saat cut atau teleport aktor. Posisi sampel pada 48 kHz adalah round(detik × 48000). Kurangi offset transien rekaman dari titik kontak. Beri fade pendek pada tepi potongan yang klik.

## Alat bantu yang dapat dijalankan

Untuk rig yang membaca volume.json seperti EP001, gunakan skrip berikut dengan VO kering WAV PCM 16 bit 48 kHz mono atau stereo. Hasil berupa nilai 0–9 tiap 20 ms. Aktifkan di jendela dialog pemeran terkait. Periksa mulut dengan telinga dan koreksi ekspresi kunci. Kalibrasi ini untuk episode baru. Pertahankan envelope lama jika gerak yang sudah disetujui harus tetap sama.

```sh
python .agents/skills/produksi-film-threejs/scripts/tata_suara.py vo.wav uji-01
python .agents/skills/produksi-film-threejs/scripts/tata_suara.py vo.wav uji-02 --cue sumber/cue.csv
```

Opsi cue membuat stem efek dan mix uji dengan penurunan level efek mengikuti energi VO. Siapkan sampel WAV berformat sama. Gunakan folder keluaran baru per percobaan. Contoh CSV masukan berikut terpisah dari laporan cue lengkap di arsip EP001.

```csv
file,aksi_s,transien_s,durasi_s,gain_db,pan
laut.wav,0,0,12,-20,0
kayu.wav,3.52,0.07,0.6,-11,-0.35
engsel.wav,5.81,0.04,1.2,-9,0.25
```

Aset relatif ke folder CSV. Waktu mulai sampel ialah aksi_s dikurangi transien_s. Durasi dihitung dari awal file, jadi potong bagian yang diinginkan dahulu. Pan berkisar dari −1 di kiri sampai 1 di kanan. Skrip menolak cue melewati batas VO atau rekaman sumber. Batasi efek panjang ke segmen yang dipilih dan buat crossfade sebelum menyusun cue. Bila ada clipping, turunkan gain, render kembali dan periksa true peak file terkirim.

## Mix dan pemeriksaan

Simpan VO kering, stem SFX dan mix stereo dengan awal yang sama. Buat loop dengan crossfade di daerah tenang. Kontrol frekuensi rendah pada angin, atur gain per cue dan turunkan ambience di bawah suku kata penting memakai envelope narasi dengan pelepasan halus. Ukur loudness, true peak, korelasi mono dan durasi sebelum serta setelah AAC. Pilih target sesuai platform. Jangan menormalkan tiap cue secara terpisah sampai jarak hilang.

```sh
ffmpeg -hide_banner -i Campuran.m4a -af ebur128=peak=true -f null -
ffmpeg -hide_banner -i Campuran.m4a -af "pan=mono|c0=0.5*c0+0.5*c1,volumedetect" -f null -
```

Dengarkan dengan headphone dan speaker kecil bila tersedia. Bandingkan VO saja dengan mix di waktu yang sama. Audit pembuka, transisi interior, satu dialog pelan, benturan terkeras dan akhir. Catat pengujian yang belum bisa dilakukan. Jika merevisi visual pada ritme sama, gunakan stream audio master sebelumnya tanpa enkode ulang. Jika waktu kontak berubah, geser cue terkait dan dengarkan ulang. Jangan menambahkan stem SFX ke mix yang sudah mengandung efek.
