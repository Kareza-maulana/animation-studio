# Audio pilot

Narasi sintetis berbahasa Indonesia. Dua take dan ambience laut berada di pilot/sumber. Tidak ada kredensial, profil suara pribadi, atau akses layanan yang dibundel. Untuk suara episode berikutnya gunakan warna suara narator yang sudah disetujui bila tersedia. Dengarkan vo-pilot.wav sebagai rujukan performa sebelum menentukan take.

| Waktu sumber | Take | Mulai di pilot |
|---|---|---|
| 0–3,96 | A | 0 |
| 9,12–12,50 | A | 4,05 |
| 12,53–15,38 | A | 11,89 |
| 15,48–18,79 | A | 15,48 |
| 19,01–21,93 | B | 19,01 |

Semua stem berdurasi 22 detik, stereo 48 kHz. vo-pilot.wav memuat potongan suara terpilih tanpa ambience tambahan. ambience.wav dan sfx.wav terpisah. Tiga stem memakai float32 sebelum pemrosesan bus akhir. mix.wav memakai PCM 16 bit. Penjumlahan sederhana di editor belum menerapkan saturasi bus akhir.

Jalankan python pilot/susun.py dari 04-audio dengan NumPy dan SciPy. Skrip membentuk ulang ketiga stem dan menulis mix-verifikasi.wav tanpa mengubah mix.wav. Hasil verifikasi awal sama byte demi byte dengan mix asli. Tidak ada rekaman narator sepanjang naskah penuh. Jika suara diubah, selaraskan subtitle dan perbarui salinan pada dua proyek render.
