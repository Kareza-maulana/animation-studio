# Penyerahan master episode

[Lihat film lengkap v1, proyek dan sinopsis](pulau-terpencil-v1/README.md). Hasil render sudah tersedia. Persetujuan publikasi dan SRT penuh belum dicatat.

## Panduan versi berikutnya

Taruh hasil episode lengkap di 08-final setelah ditinjau. Simpan uji di 07-pilot. Isi objek final pada episode.json hanya dengan jalur berkas nyata. Contoh susunan berikut perlu disesuaikan.

```json
{
  "video":"08-final/master-v1.mp4",
  "naskah":"02-naskah/narasi-v3.md",
  "vo":"04-audio/penuh/vo.wav",
  "mix":"04-audio/penuh/mix.wav",
  "subtitle":"08-final/master-v1.srt",
  "review":"09-review/persetujuan-v1.md",
  "disetujui": false
}
```

Catat siapa menyetujui, tanggal, versi, durasi aktual dan batas penggunaan. Ubah disetujui hanya jika persetujuan nyata ada. Periksa seluruh video dengan audio, preview tanpa suara, konsistensi teks, hak penggunaan dan kredit. Periksa SRT terhadap ucapan serta gerakan bibir secara manual. Gunakan FFprobe untuk membandingkan durasi dan cek decode. Tulis lokasi master eksternal untuk file besar yang disimpan terpisah, beserta ukuran dan SHA-256. Pemeriksaan lokal --final memerlukan berkas hadir pada jalurnya.
