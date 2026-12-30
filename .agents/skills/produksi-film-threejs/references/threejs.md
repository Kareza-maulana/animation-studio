# Dunia, rig, akting dan gambar akhir

## Bangun set untuk kamera

1. Tetapkan satuan dan orientasi. Pada EP001 Y ke atas, wajah netral ke +Z. Mulai dari lantai, volume tokoh, jalur langkah dan objek jangkar. Periksa tiap arah kamera dengan material polos, termasuk pantulan serta ruang untuk gerak siku. Cocokkan cakrawala dan bentuk besar dengan storyboard.
2. Beri ID aset tetap dan catat pemilik, kondisi, referensi serta hak di 03-aset/aset.csv. Ukur tinggi meja terhadap pinggul dan gagang terhadap telapak. Utamakan detail yang mencapai layar. Tempatkan prop naratif sebelum dekorasi. Pisahkan pintu, engsel, tali dan barang bergerak dari batch geometri statis.
3. Bentuk foreground, lapisan aksi dan jarak jauh. Variasikan kayu, kain, logam, kulit dan pasir dengan skala tekstur, roughness atau respons cahaya yang sesuai. Gunakan seed konsisten per set. Untuk laut kaitkan gelombang, kemiringan perahu dan pergeseran garis air pada fase yang sama. Uji batas darat dan bayangan pada pagi, senja dan malam.
4. Pakai ulang geometri dan material. Gabungkan bagian kaku pada ruang lokal masing-masing tulang. Jangan menggabungkan alis, mulut, mata atau tangan yang berubah. Buang render target, tekstur dan material milik set saat dilepas tanpa merusak aset bersama.

## Rig dan performa

Bandingkan siluet tampak depan, samping dan belakang dalam pencahayaan netral. Untuk figur kaku gunakan Bone atau Group pada pusat putar. Untuk kulit kontinu pakai SkinnedMesh, periksa normalisasi bobot, bind pose dan deformasi ekstrem. Pertahankan base rig bila masalah berasal dari pose.

- Susun root → panggul → tulang belakang → dada → leher → kepala. Dari dada cabangkan klavikula, bahu, siku, pergelangan. Dari panggul cabangkan paha, lutut, kaki. Pisahkan kontrol pandangan, kelopak, alis, rahang, bibir dan napas. Tambahkan socket properti dalam ruang telapak.
- Tentukan tujuan emosi per beat. Awali tatapan, susul kepala lalu dada dan perpindahan tumpuan. Beri antisipasi singkat, aksen tepat pada peristiwa dan pemulihan lebih lambat. Variasikan fase kiri dan kanan. Saat takut, bedakan tersentak, mencari jalan keluar dan menahan napas. Pendengar juga bereaksi. Batasi kedipan saat bukti penting terlihat.
- Untuk berjalan, ambil fase dari jarak tempuh dibagi panjang siklus. Tahan posisi telapak di dunia pada fase menapak, angkat saat melangkah dan imbangi dengan rotasi panggul, tangan serta turunnya pusat massa. Periksa kontak pada kecepatan seperempat. Saat jatuh atau bangun, beri titik tumpu sebelum pusat massa berpindah.
- Untuk IK dua ruas, ubah sasaran ke ruang induk bahu. Batasi jarak di antara selisih dan jumlah panjang ruas dengan epsilon. Tentukan panjang proyeksi siku lewat aturan kosinus dan pilih arah tekuk stabil menjauhi badan. Campur orientasi dengan quaternion menuju solusi hanya selama kontak. Saat serah terima, evaluasi satu transform dunia bersama lalu pindahkan parent sambil mempertahankan transform. Setelah lepas gunakan lintasan benda sendiri.
- Untuk dialog tandai pemeran dan jendela bicara. Hitung envelope VO kering, haluskan cepat saat membuka dan sedikit lebih lambat saat menutup. Pisahkan kontrol mulut dialog, napas dan teriakan rekaman. Uji hening dan interupsi agar semua mulut tidak bergerak bersamaan.

## Jam adegan dan kamera

Gunakan satu fungsi pose dari detik absolut. Pulihkan keadaan prop di setiap seek. Hindari integrasi berbasis kecepatan pemutar, waktu sistem atau acak tanpa seed. Contoh bentuk aksen yang kembali ke nol berikut dapat dipakai untuk lengan, diikuti bahu dengan selisih fase.

```js
function ease(a,b,t){
  const u = Math.min(1, Math.max(0,(t-a)/(b-a)))
  return u*u*(3-2*u)
}
const accent = (t,at,rise,fall) => ease(at-rise,at,t)-ease(at,at+fall,t)
```

Untuk framing frontal, jarak ke bidang fokus kira-kira tinggi ruang yang ingin tampak dibagi dua kali tangen setengah FOV vertikal. Tinjau ruang kepala dan tangan saat lensa bergerak. Ubah eye dan target dengan lintasan terpisah. Pertahankan fokus pada mata atau bukti, uji ulang saat melewati objek dekat.

HP memakai permukaan layar yang mengikuti genggaman. Untuk video di monitor, gunakan Scene, kamera dan WebGLRenderTarget kedua dengan aspek panel. Evaluasi aksi subadegan dari waktu film dikurangi waktu mulai. Render ke tekstur, pulihkan target renderer sebelumnya, lalu render kamera utama. Pisahkan noise dan timecode ke shader panel. Uji dari posisi Damar dan setelah seek mundur.

## Cahaya dan warna

Kerjakan per kondisi cahaya. Tentukan arah matahari atau lampu praktis, tambahkan fill secukupnya untuk mata, rim untuk siluet dan kontak bayangan di lantai. Periksa tekstur warna sRGB dan peta data linear. Gabungkan cahaya dalam ruang linear. Atur eksposur, kontras midtone, saturasi dan highlight roll-off pada pass akhir. Terapkan konversi tampilan sekali. Periksa agar shader layar dan tonemapping utama tidak menggandakan gamma. Bandingkan wide, wajah dan prop dengan panel, termasuk transisi dua lokasi. Periksa clipping, kabut yang menghapus siluet, bloom pada teks dan kedipan grain pada MP4.

Contoh implementasi EP001 di dalam folder film memakai core.js untuk bahan, island.js dan rooms.js untuk set, cast.js untuk FK dan ekspresi, contact.js untuk IK, lens.js untuk kamera, rekaman.js untuk subadegan dan render.js untuk grading. Gunakan director.js sebagai titik masuk untuk mengikuti dependensi, termasuk perubahan keadaan setelah cut.
