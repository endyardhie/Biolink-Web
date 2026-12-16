# Ruang Rona

Furnitur ruang tamu dengan simulasi penempatan kursi dan meja berdasarkan lebar ruang.

[Demo](https://endyardhie.github.io/Biolink-Web/ruang-rona/) · [Download ZIP](https://endyardhie.github.io/Biolink-Web/downloads/ruang-rona.zip) · [Galeri](../README.md)

<img src="preview.jpg" width="340" alt="Tampilan Ruang Rona dengan navigasi bawah">

## Cara pakai

1. Ekstrak ZIP atau salin seluruh folder. Buka `index.html` di browser tanpa instalasi.
2. Ganti identitas, teks, harga, peta, dan alamat email contoh di `index.html`. Samakan nominal dalam pilihan formulir dengan harga yang ditampilkan di halaman.
3. Sesuaikan warna di `:root` dalam `styles.css` serta foto `hero.webp` dan `detail.webp` berikut teks alternatifnya.
4. Unggah isi folder ke hosting statis dengan HTTPS agar browser dapat mendukung berbagi dan menyalin teks.

## Interaksi

Navigasi bawah berisi Beranda, Koleksi, Tata ruang, Kontak. Tombol navigasi menggunakan atribut `data-to` yang merujuk ke ID panel. Tombol `data-buy` memilih opsi formulir berdasarkan indeks mulai dari nol. Simulasi menjumlahkan dua kursi selebar 88 cm dan meja 72 cm. Sesuaikan ukuran pada CSS denah dan fungsi update jika produknya berubah.

Semua data merupakan contoh. Kalkulator di `script.js` berjalan di perangkat. Menyalin rincian tidak mengirim data, menyimpan reservasi, atau memproses pembayaran.

## Lisensi

[Kode MIT](LICENSE). Font lokal (dm-sans, fraunces) dan ikon Lucide disertai [lisensi](THIRD-PARTY-LICENSES.txt). Gambar dibuat dengan OpenAI ImageGen. Screenshot ponsel tersedia di `preview.jpg`.
