# Atap Terang

Paket panel surya rumah dengan simulasi produksi energi bulanan dan opsi pemantauan.

[Demo](https://endyardhie.github.io/Biolink-Web/atap-terang/) · [Download ZIP](https://endyardhie.github.io/Biolink-Web/downloads/atap-terang.zip) · [Galeri](../README.md)

<img src="preview.jpg" width="340" alt="Tampilan Atap Terang dengan navigasi bawah">

## Cara pakai

1. Ekstrak ZIP atau salin seluruh folder. Buka `index.html` di browser tanpa instalasi.
2. Ganti identitas, teks, harga, peta, dan alamat email contoh di `index.html`. Samakan nominal dalam pilihan formulir dengan harga yang ditampilkan di halaman.
3. Sesuaikan warna di `:root` dalam `styles.css` serta foto `hero.webp` dan `detail.webp` berikut teks alternatifnya.
4. Unggah isi folder ke hosting statis dengan HTTPS agar browser dapat mendukung berbagi dan menyalin teks.

## Interaksi

Navigasi bawah berisi Beranda, Paket, Energi, Kontak. Tombol navigasi menggunakan atribut `data-to` yang merujuk ke ID panel. Tombol `data-buy` memilih opsi formulir berdasarkan indeks mulai dari nol. Faktor kinerja 80% dan jam efektif hanyalah asumsi ilustratif. Sesuaikan di panel Energi dan fungsi update sesuai data lokasi.

Semua data merupakan contoh. Kalkulator di `script.js` berjalan di perangkat. Menyalin rincian tidak mengirim data, menyimpan reservasi, atau memproses pembayaran.

## Lisensi

[Kode MIT](LICENSE). Font lokal (plus-jakarta-sans) dan ikon Lucide disertai [lisensi](THIRD-PARTY-LICENSES.txt). Gambar dibuat dengan OpenAI ImageGen. Screenshot ponsel tersedia di `preview.jpg`.
