# Pemeriksaan teknis EP001

| Komponen | Hasil ekspor |
|---|---|
| Film | H.264 High, 1920 × 1080, 24 fps, 19.340 frame, 805,833333 detik |
| Audio | AAC stereo 48 kHz, 805,810 detik. Selisih terhadap gambar kurang dari satu frame |
| Struktur | 84 adegan, 14 bab. Batas adegan dan perubahan sudut kamera berbeda |
| Berkas MP4 | 949.549.719 byte |
| SHA-256 MP4 | `2630e7aecbfd3cb0a85b02eeb65a413a7bcdbf093920f7c984d6305eb52c9f14` |
| SHA-256 payload AAC | `9ee29ee2f289dedb000f102cbe6310dfa0f5ddc6f4db29f671ddd0182433f092` |

FFmpeg berhasil membaca gambar dan suara dari awal sampai akhir tanpa kesalahan decode. Stream video sesudah penggabungan identik dengan empat rentang frame yang dirender. Payload AAC identik dengan versi yang dipakai sebelum revisi monitor. Pemeriksaan visual mencakup sambungan, layar HP, monitor, suntikan dan adegan penyelamatan. Uji seek ulang pada 485,38, 489,16 dan 499,68 detik menghasilkan gambar yang sama pada pemutar.

Versi ini disimpan sebagai hasil render lengkap. Tidak ada SRT penuh dalam paket. Persetujuan rilis kreatif terpisah dari pemeriksaan teknis dan dari persetujuan thumbnail.
