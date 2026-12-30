# Animation Studio

Panduan kerja agen untuk serial animasi cerita berbahasa Indonesia. Mulai dari judul, berhenti di tahap yang ingin ditinjau, lalu lanjutkan berdasarkan keputusan yang sudah tersimpan.

[Mulai dari EP001](episodes/EP001-pulau-misterius/README.md) · [Acuan gaya v1](series/v1/gaya.md) · [Aturan agen](AGENTS.md) · [Semua skill](.agents/skills/)

![Master tokoh Aku, tampak depan, tiga perempat, samping dan belakang](series/v1/karakter/aku/turnaround.png)

## Film lengkap

[Pulau Terpencil · 1080p](episodes/EP001-pulau-misterius/08-final/pulau-terpencil-v1/README.md) memuat film, sinopsis, storyboard, pemutar Three.js, audio dan hasil pemeriksaan. Gunakan [panduan menyatukan MP4](episodes/EP001-pulau-misterius/08-final/pulau-terpencil-v1/README.md#menonton-mp4) untuk memulihkan video asli dari 38 bagian Git LFS. Pasang Git LFS sebelum clone untuk mengambil audio pemutar. Jalankan `git lfs pull` bila hanya menerima penunjuk.

> Gunakan $produksi-film-threejs untuk menyutradarai episode dari brief dan VO sampai render. Ikuti aset seri, buat storyboard, animasikan rig dan properti, susun efek suara dan periksa MP4 final.

## Setelah mengunduh dari GitHub

Buka folder yang berisi README ini. Jalankan sekali dengan Python 3.10 atau lebih baru.

```sh
python tools/studio.py cek EP001-pulau-misterius
```

Perintah ini menyatukan pecahan kedua MP4 dan membuka kompresi anim.bin bila berkas utuh belum ada. Setiap hasil diperiksa dengan SHA-256 sebelum ditulis. Pemulihan pilot bekerja secara lokal. Jika berkas sudah ada, skrip mempertahankannya dan melaporkan perbedaan terhadap inventaris. Pemutar mandiri [Putar.html](episodes/EP001-pulau-misterius/06-produksi/threejs/Putar.html) dapat dibuka langsung secara lokal tanpa langkah tersebut.

## Gunakan dengan agen

Buka akar repositori sebagai proyek agar agen bisa membaca AGENTS.md dan .agents/skills. Jika klien tidak memuat skill otomatis, sebutkan jalur SKILL.md terkait dalam permintaan. Panduan ini berada di repo dan bisa dibaca agen lain tanpa instalasi global.

| Tahap | Panduan | Pertanyaan review |
|---|---|---|
| 1 | [Sutradara naratif](.agents/skills/sutradara-naratif/SKILL.md) | Pengalaman apa yang dijanjikan judul? |
| 2 | [Bangun plot](.agents/skills/bangun-plot/SKILL.md) | Keputusan siapa yang menyebabkan akhir itu? |
| 3 | [Ritme cerita](.agents/skills/ritme-cerita/SKILL.md) | Kapan penonton dapat jawaban dan waktu bernapas? |
| 4 | [Naskah narator](.agents/skills/naskah-narator/SKILL.md) | Bagian mana perlu dialog atau cukup tatapan? |
| 5 | [Karakter seri](.agents/skills/karakter-seri/SKILL.md) | Apakah siluet dan ekspresi konsisten? |
| 6 | [Produksi film Three.js](.agents/skills/produksi-film-threejs/SKILL.md) | Apakah set, akting, kamera dan efek suara menyampaikan perubahan cerita dalam render final? |
| 7 | [Arsip episode](.agents/skills/arsip-episode/SKILL.md) | Versi mana yang digunakan dan apa yang masih kurang? |
| 8 | [Produksi thumbnail](.agents/skills/produksi-thumbnail/SKILL.md) | Apakah genre, konflik dan pertanyaan cerita terbaca pada layar kecil? |

## Contoh permintaan

> Gunakan $sutradara-naratif dan $bangun-plot untuk EP002. Judul kerja “Aku Mendengar Suaraku dari Kamar Kosong”. Pertahankan desain Aku v1. Buat outline, peta petunjuk dan perkembangan tokoh. Berhenti sebelum menulis narasi.

> Gunakan $ritme-cerita untuk menilai EP001 dari peringatan Bima sampai Damar masuk. Tunjukkan kapan Aku mulai ragu, kapan ia punya bukti dan kapan ia bertindak. Jangan mengubah naskah.

> Gunakan $karakter-seri dan $produksi-film-threejs untuk menyiapkan adegan dermaga timur berdasarkan V2. Bedakan desain yang sudah tersedia dari aset yang masih dibutuhkan. Jangan merender video.

> Gunakan $produksi-thumbnail untuk episode aktif. Baca judul terbaru, naskah dan master seri; buat tiga visual hook berbeda, uji ukuran kecil dan iterasikan kandidat yang dipilih. Simpan kandidat sampai ada persetujuan.

## Struktur dan versi

- **series/v1** menyimpan pedoman dan lembar acuan lintas episode. ID Aku tetap sama. Kehadiran tamu bergantung pada cerita.
- **episodes/EP001-pulau-misterius** menyimpan naskah lengkap V2, desain eksplorasi, audio pilot yang dipisah per lapisan, sumber Blender dan Three.js, dua versi pilot 22 detik, serta film lengkap 24 fps di 08-final.
- **10-thumbnail** merupakan folder opsional per episode untuk brief, kandidat dan final yang disetujui. Lihat [thumbnail final EP001](episodes/EP001-pulau-misterius/10-thumbnail/brief-v1.md). Status thumbnail tidak mengubah status pilot/master episode.
- **templates** menyediakan format kosong. **tools** memeriksa folder, versi acuan, daftar aset, frame shot dan pemisahan pilot dari final.

## Menjalankan alat

Gunakan Python 3.10 atau lebih baru dari akar proyek. Di Windows, gunakan py jika perintah python tidak tersedia. Ganti contoh ID dan judul saat memulai episode sungguhan.

```sh
python tools/studio.py cek EP001-pulau-misterius
python -m unittest discover -s tests
python tools/studio.py cek-thumbnail EP001-pulau-misterius
python tools/studio.py baru EP002-kamar-kosong "Aku Mendengar Suaraku dari Kamar Kosong" --gaya v1
```

Perintah baru menolak nomor yang sudah dipakai. Episode baru menunjuk versi acuan yang dipilih melalui episode.json dan acuan.json. Tahap pengembangan boleh memiliki daftar shot kosong. Ketika mulai mengisi shot, gunakan nomor frame inklusif mulai 1 dan ID aset dipisah tanda |. Biarkan sumber aset kosong hanya bila statusnya rencana.

Untuk membuat naskah rekam tanpa tag, gunakan satu blok berlabel text di Markdown. Perintah berikut menolak menimpa hasil sebelumnya.

```sh
python tools/studio.py teks episodes/EP002-kamar-kosong/02-naskah/narasi-v1.md episodes/EP002-kamar-kosong/02-naskah/vo-v1.txt
```

Sesudah meninjau perubahan yang disengaja, perbarui inventaris. Periksa kembali daftar perubahan sebelum commit. Hash mendeteksi perubahan isi berkas dan tetap memerlukan review manusia untuk makna cerita serta kecocokan visual.

```sh
python tools/studio.py inventaris EP002-kamar-kosong
python tools/studio.py cek EP002-kamar-kosong
```

Saat mengalihkan shot list ke versi penuh, simpan salinan shot pilot dan set lingkup_shot ke penuh. Ikuti [petunjuk master](templates/final.md). Gunakan opsi --final hanya setelah persetujuan nyata. Pemeriksaan final memerlukan FFprobe. Episode lengkap EP001 masih menunggu persetujuan rilis dan belum memiliki SRT penuh.

## Sumber dan distribusi

Referensi tontonan pihak ketiga tidak disertakan. Dialog, master karakter, bahan suara dan proyek berada dalam arsip produksi. Lisensi bawaan Three.js tersedia di [package/LICENSE](episodes/EP001-pulau-misterius/06-produksi/threejs/package/LICENSE). Persetujuan untuk mempublikasikan bahan EP001 tidak otomatis berlaku pada episode berikutnya. Periksa hak dan visibilitas sebelum publikasi berikutnya.
