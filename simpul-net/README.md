# Simpul Net

Perangkat Wi-Fi, switch, dan kabel dengan simulasi jumlah titik akses berdasarkan luas ruangan dan jumlah lantai.

[Demo](https://endyardhie.github.io/Biolink-Web/simpul-net/) · [Download ZIP](https://endyardhie.github.io/Biolink-Web/downloads/simpul-net.zip) · [Galeri](../README.md)

<img src="preview.jpg" width="340" alt="Tampilan Simpul Net dengan navigasi bawah">

## Cara pakai

1. Ekstrak ZIP atau salin seluruh folder. Buka `index.html` di browser tanpa instalasi.
2. Ganti identitas, teks, harga, peta, dan alamat email contoh di `index.html`. Samakan nominal dalam pilihan formulir dengan harga yang ditampilkan di halaman.
3. Sesuaikan warna di `:root` dalam `styles.css` serta foto `hero.webp` dan `detail.webp` berikut teks alternatifnya.
4. Unggah isi folder ke hosting statis dengan HTTPS agar browser dapat mendukung berbagi dan menyalin teks.

## Interaksi

Navigasi bawah berisi Beranda, Produk, Simulasi, Kontak. Tombol navigasi menggunakan atribut `data-to` yang merujuk ke ID panel. Tombol `data-buy` memilih opsi formulir berdasarkan indeks mulai dari nol. Ubah asumsi luas per titik pada fungsi coverage dan penjelasan di panel Simulasi.

Semua data merupakan contoh. Kalkulator di `script.js` berjalan di perangkat. Menyalin rincian tidak mengirim data, menyimpan reservasi, atau memproses pembayaran.

## Lisensi

[Kode MIT](LICENSE). Font lokal (space-grotesk) dan ikon Lucide disertai [lisensi](THIRD-PARTY-LICENSES.txt). Gambar dibuat dengan OpenAI ImageGen. Screenshot ponsel tersedia di `preview.jpg`.
