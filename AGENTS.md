# Aturan studio

Gunakan bahasa Indonesia. Awali dengan membaca brief terbaru, episode.json pada episode yang dipilih, series/<versi>/gaya.md dan referensi visual terkait. Permintaan pengguna yang terbaru menentukan lingkup. Pisahkan fakta sumber dari rekomendasi baru. Jangan memulai video bila yang diminta hanya plot, desain, atau arsip.

## Peta kerja

Pilih satu atau beberapa SKILL.md di .agents/skills sesuai pekerjaan. Agen yang tidak mendeteksi skill otomatis dapat membuka berkasnya langsung.

| Permintaan | Direktori | Hasil |
|---|---|---|
| Arahan, tema, revisi lintas tahap | sutradara-naratif | arah dan keputusan cerita |
| Kausalitas, konflik, akhir | bangun-plot | beat, petunjuk, perkembangan tokoh |
| Perhatian, tempo, tensi | ritme-cerita | peta pertanyaan dan pelepasan |
| VO tertulis dan dialog | naskah-narator | narasi bertag dan versi bersih |
| Wajah dan tubuh, casting | karakter-seri | lembar desain dan pemeriksaan konsistensi |
| Produksi film, storyboard, set, properti dan kamera | produksi-film-threejs | panel, animatic, aset dan daftar shot |
| Pembacaan dan sinkron | produksi-film-threejs | cue, VO, ambience, SFX, mix dan SRT |
| Three.js, rig, gerak, warna dan render | produksi-film-threejs | pemutar, proyek, MP4 dan kontrol mutu |
| Folder, validasi dan master | arsip-episode | episode, inventaris dan status penyerahan |
| Visual hook, thumbnail, revisi dan varian | produksi-thumbnail | brief, review dan thumbnail 16:9 |

## Aturan revisi

- Jangan menggabungkan dua episode atau menebak mana episode aktif jika ada lebih dari satu kandidat. Jangan mempromosikan eksperimen menjadi desain tetap.
- Bawa hanya ciri seri yang memang berulang. Tokoh, motif dan konflik khusus sebuah episode tidak otomatis berlaku di episode lain.
- Simpan revisi bernomor dan tulis dampaknya ke naskah, aset, VO, shot serta subtitle. Jika waktu VO berubah, cek ulang setiap cut setelahnya. Pertahankan file sumber dan asal aset.
- Gunakan ID stabil untuk tokoh, properti, beat dan shot. Jalur aset di CSV relatif ke akar proyek. Jalur keluaran di episode.json relatif ke folder episode.
- Jika bahan privat tidak ada pada salinan kerja, laporkan yang belum tersedia dan lanjutkan tahap yang independen. Jangan menebak gambar, suara, izin atau persetujuan.
- Persetujuan thumbnail terpisah dari persetujuan master episode. Simpan di 10-thumbnail dengan versi dan status, tanpa mengubah isi naskah atau acuan seri.
- Master seri baru membutuhkan keputusan eksplisit. Gaya lama dikunci per versi. Jangan mengganti isi rujukan lama hanya untuk meloloskan pemeriksaan.

EP001 menyimpan pilot 30 fps dan film penuh 24 fps secara terpisah. Untuk revisi film penuh, gunakan final.proyek di episode.json dan petunjuk di folder itu. Gunakan Git LFS untuk berkas media di paket film lengkap.

Pada salinan GitHub, jalankan python tools/studio.py cek EP001-pulau-misterius sebelum membuka media EP001. Hasil utuh lokal diabaikan Git karena sumber identik berada di pecahan terverifikasi. Gunakan nama versi baru untuk revisi, jangan menimpa media hasil pemulihan.
