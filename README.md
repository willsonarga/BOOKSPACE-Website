# BOOKSPACE — Katalog Toko Buku Independen & Ulasan Buku

Aplikasi antarmuka web (front-end) untuk sistem informasi katalog toko buku independen dan ulasan pembaca. Proyek ini disusun sebagai pemenuhan **Tugas Projek Akhir Mata Kuliah Desain Web (2026)** dengan memilih **Studi Kasus No. 12: Katalog Toko Buku Independen & Ulasan Buku**.

---

## Anggota Kelompok 2 (Kelas A)

| No | Nama Lengkap | NPM |
| :--- | :--- | :--- |
| 1 | Agil Nopriatama | 2025606601048 |
| 2 | Inggita Ramadhani | 2025606601014 |
| 3 | Willson Arga Radita | 2025606601025 |
| 4 | Hafis Alfarizi | 2025606601016 |
| 5 | Nofal Rizki Pratama | 2025606601030 |

---

## Konsep Desain & Antarmuka

* **Tata Letak (Layout):** Mengusung gaya minimalis yang terinspirasi dari rak buku independen dengan hierarki visual yang bersih dan navigasi konsisten di seluruh halaman.
* **Tipografi:** Menggunakan kombinasi font **Playfair Display** (serif) untuk judul dan tajuk editorial agar terasa klasik dan literer, dipadukan dengan **DM Sans** (sans-serif) untuk teks isi dan elemen antarmuka agar mudah dibaca.
* **Responsivitas:** Dirancang agar nyaman diakses baik melalui perangkat desktop maupun layar ponsel (*mobile-friendly*).

---

## Fitur Utama & Struktur Halaman

Aplikasi terdiri dari 5 halaman utama yang saling terhubung:

1. **Beranda (`index.html`):** Menampilkan bagian *hero*, pintasan eksplorasi kategori buku (Fiksi, Pengembangan Diri, Romansa, Sejarah), kurasi buku pilihan minggu ini beserta rating bintang, serta kutipan literasi.
2. **Katalog Buku (`catalog.html`):** Menampilkan daftar koleksi buku lengkap dengan fitur pencarian *real-time* berdasarkan judul maupun nama penulis.
3. **Detail & Ulasan Buku (`detail.html`):** Menyajikan informasi lengkap mengenai buku yang dipilih, sinopsis, rating bintang, kutipan ulasan pembaca, serta tombol untuk menyimpan buku ke daftar keinginan.
4. **Wishlist (`wishlist.html`):** Menyimpan daftar buku favorit pengguna secara persisten di peramban menggunakan **Web Storage API (`localStorage`)**, lengkap dengan penghitung jumlah buku dan opsi hapus item.
5. **Tentang & Ulasan (`about.html`):** Memuat informasi seputar komunitas baca dan profil toko buku independen BOOKSPACE.
