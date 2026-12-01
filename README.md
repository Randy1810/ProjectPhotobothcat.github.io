# Photo Booth

Web photo booth: 4 foto otomatis, 11 desain strip berornamen, GIF animasi, dan QR untuk mengambil hasil.

## Bahasa & teknologi
| Bahasa | Dipakai untuk |
|---|---|
| **HTML** (`index.html`) | Struktur halaman |
| **CSS** (`css/style.css`) | Tema burgundy, tirai, lampu, animasi |
| **JavaScript** (`js/`) | Kamera, canvas strip, encoder GIF, QR, tampilan hasil |
| **Python** (`server.py`) | Server lokal untuk QR + penyimpanan hasil (tanpa library tambahan) |
| **Python** (`build.py`) | Menggabungkan semua jadi satu file HTML |

## Struktur
```
index.html          markup
css/style.css       gaya dasar, tirai, lampu, awan, kartu hasil
css/cats.css        rupa, pose, dan animasi kucing
css/responsive.css  tampilan HP, tablet, dan tombol zoom
css/fullscreen.css  kamera layar penuh
js/config.js        konfigurasi, elemen DOM, deteksi server
js/ornaments.js     fungsi gambar ornamen
js/themes.js        11 desain strip (tata letak + ornamen)
js/strip.js         render strip, miniatur, filter
js/camera.js        kamera, hitung mundur, unggah foto
js/gif.js           encoder GIF (LZW)
js/share.js         QR, unggah hasil, halaman hasil, unduh
js/effects.js       lampu, judul, awan, bintang jatuh
js/cats.js          kucing: aktivitas, berantem, klik, seret
js/zoom.js          tombol perkecil/perbesar tampilan
js/fullscreen.js    kamera layar penuh + pengaturan efek & strip
js/main.js          penghubung & inisialisasi
js/vendor/qrcode.js qrcode-generator 1.4.4 (MIT)
server.py           server lokal
build.py            -> dist/photobooth-single.html
```

## Menjalankan
```
python3 server.py        # lalu buka http://localhost:8000
```
Buka di komputer lewat `localhost` (kamera butuh localhost/https). Setelah 4 foto, QR muncul
otomatis. Scan dengan HP yang **satu Wi-Fi**; hasilnya (GIF, strip, tiap foto) baru terbuka
setelah QR di-scan. Hasil tersimpan di folder `data/`.

Tanpa `server.py` (buka `index.html` langsung), QR tidak tersedia dan hasil ditampilkan
langsung dengan tombol Unduh.

## Menambah desain strip
Tambahkan satu objek di array `T` pada `js/themes.js`: `W`, `H`, `S` (posisi foto), `bg()`, `fg()`.

## Kucing
- Hanya 3 kucing di awal (tombol "+ Kucing" menambah, maksimal 12).
- Mereka bergerak sendiri: berjalan, makan, tidur, bersih-bersih, main benang, meregang, dan kadang berantem (awan debu).
- Klik kucing: senang -> marah -> berbaring (berulang).
- Tahan lalu seret: kucing diangkat (menggantung), lepas untuk menaruhnya di mana saja. Dekat tepi layar, halaman ikut tergulung.
- Kucing menempel pada halaman: ikut bergeser saat di-scroll, tanpa berguling.

## Ukuran & HP
- Tombol "- 100% +" di kanan judul memperkecil/memperbesar tampilan (60% - 150%).
- Di layar sempit (<= 900px) tata letak menjadi satu kolom; di HP (<= 560px) tombol lebih besar dan hasil tampil 2 kolom.

## Strip 1/2
Desain "Kucing 1/2" membagi 4 foto menjadi dua setengah strip (foto 1-2 dan foto 3-4), masing-masing berhias kucing dan bisa diunduh terpisah ("Strip 1/2" dan "Strip 2/2").

## Layar penuh kamera
- Tombol di pojok kanan atas kamera membuka layar penuh (di browser yang tidak mendukung, dipakai mode layar penuh buatan).
- Di layar penuh ada tombol Mulai foto, Ulangi, Efek & strip, dan Keluar. Spasi = mulai foto, Esc = keluar.
- "Efek & strip": pilih efek foto (Normal, Hitam putih, Sepia, Cerah, Vintage, Dingin, Hangat), tampilkan/sembunyikan strip di layar,
  atur posisi (kiri/kanan) dan ukurannya, serta ganti desain strip. Pilihan ikut tersinkron dengan halaman utama.
