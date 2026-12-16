# Lysa House

Guest house bergaya Skandinavia dengan galeri eksterior dan kamar, pilihan sarapan, dan perhitungan tanggal keluar.

[Demo](https://endyardhie.github.io/Biolink-Web/lysa-house/) · [Download ZIP](https://endyardhie.github.io/Biolink-Web/downloads/lysa-house.zip) · [Galeri](../README.md)

<img src="preview.jpg" width="340" alt="Tampilan Lysa House dengan navigasi bawah">

## Cara pakai

1. Ekstrak ZIP atau salin seluruh folder. Buka `index.html` di browser tanpa instalasi.
2. Ganti identitas, teks, harga, peta, dan alamat email contoh di `index.html`. Samakan nominal dalam pilihan formulir dengan harga yang ditampilkan di halaman.
3. Sesuaikan warna di `:root` dalam `styles.css` serta foto `hero.webp` dan `detail.webp` berikut teks alternatifnya.
4. Unggah isi folder ke hosting statis dengan HTTPS agar browser dapat mendukung berbagi dan menyalin teks.

## Interaksi

Navigasi bawah berisi Beranda, Kamar, Panduan, Kontak. Tombol navigasi menggunakan atribut `data-to` yang merujuk ke ID panel. Tombol `data-buy` memilih opsi formulir berdasarkan indeks mulai dari nol. Tarif kamar dan sarapan berlaku per malam. Ganti jam kedatangan pada Panduan dan Kontak secara bersamaan.

Semua data merupakan contoh. Kalkulator di `script.js` berjalan di perangkat. Menyalin rincian tidak mengirim data, menyimpan reservasi, atau memproses pembayaran.

## Lisensi

[Kode MIT](LICENSE). Font lokal (manrope, cormorant-garamond) dan ikon Lucide disertai [lisensi](THIRD-PARTY-LICENSES.txt). Gambar dibuat dengan OpenAI ImageGen. Screenshot ponsel tersedia di `preview.jpg`.
