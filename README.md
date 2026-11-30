# Photo Booth

Web photo booth: 4 foto otomatis, 10 desain strip berornamen, GIF animasi, dan QR untuk mengambil hasil.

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
css/style.css       gaya & animasi
js/config.js        konfigurasi, elemen DOM, deteksi server
js/ornaments.js     fungsi gambar ornamen
js/themes.js        10 desain strip (tata letak + ornamen)
js/strip.js         render strip, miniatur, filter
js/camera.js        kamera, hitung mundur, unggah foto
js/gif.js           encoder GIF (LZW)
js/share.js         QR, unggah hasil, halaman hasil, unduh
js/effects.js       lampu, judul, awan, bintang jatuh, kucing interaktif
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

## Kucing interaktif
- Klik kucing: senang -> marah -> berbaring (berulang), masing-masing dengan animasi sendiri.
- Tahan lalu seret: kucing diangkat (menggantung dan bergoyang), lepas untuk menaruhnya di mana saja.
- Tombol "+ Kucing" menambah kucing baru. Kucing yang berjalan juga bisa diangkat.
