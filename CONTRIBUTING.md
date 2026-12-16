# Kontribusi ke Biolink-Web

Terima kasih telah membantu memperluas koleksi template biolink yang gratis digunakan semua orang.

## Menambahkan template

1. Fork repo dan buat branch untuk perubahan Anda.
2. Buat satu folder baru menggunakan huruf kecil dan tanda hubung, misalnya `toko-bunga/`. Jangan menimpa template lain.
3. Sertakan `index.html`, aset lokal yang diperlukan, `README.md`, `preview.jpg` atau `preview.png`, dan salinan lisensi MIT repo.
4. Tulis petunjuk penggunaan, bagian yang perlu diganti, kebutuhan dependensi jika ada, serta informasi demo.
5. Tambahkan template ke tabel koleksi pada README utama dan ke galeri di `index.html` utama. Sesuaikan jumlah template. Untuk galeri, gunakan screenshot versi ponsel dengan lebar viewport 390 piksel.
6. Ajukan pull request berisi deskripsi template dan hasil pemeriksaan.

## Pedoman

- Utamakan HTML/CSS/JavaScript yang dapat digunakan tanpa proses build. Setiap folder harus mandiri; jangan mengandalkan aset template lain.
- Gunakan data contoh dan tandai sebagai demo. Jangan sertakan data pribadi, kredensial, atau token.
- Gunakan visual benda, pemandangan, atau tipografi. Hindari gambar dan ikon manusia atau hewan serta audio musik, termasuk pada screenshot.
- Gunakan aset buatan sendiri atau aset dengan izin redistribusi yang sesuai; sertakan atribusi yang diwajibkan.
- Jangan menambahkan pelacak, iklan, atau permintaan jaringan tersembunyi.
- Jaga dukungan perangkat seluler, navigasi keyboard, fokus yang terlihat, dan kontras yang mudah dibaca.
- Periksa tautan, tombol, dialog, FAQ, serta tampilan pada layar sempit dan desktop sebelum mengajukan perubahan.
- Kontribusi kode menggunakan lisensi MIT repo; jelaskan lisensi aset pihak ketiga jika ada.

Untuk memperbaiki template yang sudah ada, jelaskan masalah dan hasil setelah perbaikannya. Sertakan gambar jika tampilan berubah.

## Unduhan per template

Di setiap kartu, arahkan tautan demo ke `nama-folder/index.html` dengan `target="_blank"`. Tambahkan tautan `href="downloads/nama-folder.zip"` dan `download="nama-folder.zip"` di samping kode sumber. Sertakan juga tautan ke ZIP pada tabel README.

Setelah memperbarui template dan screenshot, masukkan file template ke Git dengan `git add nama-folder/`. Jalankan perintah berikut di direktori utama menggunakan Python 3.9 atau lebih baru dan Git.

```sh
python3 scripts/build_zips.py
python3 scripts/build_zips.py --check
git add downloads/
```

Skrip membaca isi file kerja yang terdaftar di Git. Hanya file dari satu folder template yang masuk ke setiap arsip. Tautan kembali ke koleksi di README arsip mengarah ke galeri online. Jika template dihapus, hapus ZIP terkait juga. Sertakan arsip yang berubah dalam commit yang sama dengan sumbernya.

Uji tombol **Download ZIP** di galeri, ekstrak ke folder kosong, lalu buka `index.html`. Pembuatan ZIP hanya diperlukan untuk memelihara galeri. Pengguna template tidak perlu memasang Python atau Git.
