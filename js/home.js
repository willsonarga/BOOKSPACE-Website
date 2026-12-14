// Halaman beranda: statistik, buku pilihan, rekomendasi bulan ini, dan daftar genre.
(function () {
  "use strict";
  const aman = DataBuku.amankanTeks;

  // buku yang tampil di "Pilihan Editor dan Terlaris" [judul, penulis]
  const BUKU_PILIHAN = [
    ["Laskar Pelangi", "Andrea Hirata"],
    ["Bumi Manusia", "Pramoedya Ananta Toer"],
    ["Hujan", "Tere Liye"],
    ["Cantik Itu Luka", "Eka Kurniawan"]
  ];
  const BUKU_REKOMENDASI = ["Laut Bercerita", "Leila S. Chudori"];

  function cariBuku(judul, penulis) {
    return dataBuku.find((b) => b.title === judul && b.author === penulis);
  }

  function hitungRataRataRating() {
    let total = 0;
    dataBuku.forEach((buku) => {
      total += buku.rating;
    });
    return total / dataBuku.length;
  }

  function tampilkanStatistik() {
    const jumlahPenulis = new Set(dataBuku.map((b) => b.author)).size;

    const angka = {
      "stat-books": dataBuku.length,
      "stat-authors": jumlahPenulis,
      "stat-genres": DataBuku.daftarGenre().length,
      "stat-rating": hitungRataRataRating().toFixed(1)
    };

    Object.keys(angka).forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = angka[id];
    });
  }

  function tampilkanBukuPilihan() {
    const wadah = document.getElementById("picksGrid");
    const daftarBuku = BUKU_PILIHAN
      .map((pasangan) => cariBuku(pasangan[0], pasangan[1]))
      .filter(Boolean);

    wadah.innerHTML = daftarBuku.map((buku) => KartuBuku.buatHtml(buku)).join("");
  }

  function tampilkanRekomendasi() {
    const wadah = document.getElementById("featured");
    const buku = cariBuku(BUKU_REKOMENDASI[0], BUKU_REKOMENDASI[1]);
    if (!buku || !wadah) return;

    const ulasan = (ULASAN_CONTOH[buku.genre] || ULASAN_CONTOH.Drama)[0];
    const infoBuku = [buku.publisher, buku.year, buku.pages].filter(Boolean).map(aman).join(" · ");

    wadah.innerHTML = `
      <a class="featured-cover" href="${DataBuku.urlDetail(buku)}">
        <img class="js-cover" src="${aman(buku.image)}" alt="Sampul ${aman(buku.title)}">
      </a>
      <div class="featured-body">
        <h2>Rekomendasi Bulan Ini</h2>
        <h3>${aman(buku.title)}</h3>
        <p class="featured-author">${aman(buku.author)} &middot; ${aman(buku.genre)}</p>
        <p class="featured-facts">${infoBuku} &middot; ★ ${buku.rating.toFixed(1)} (${buku.reviewCount} ulasan)</p>
        <p class="featured-synopsis">${aman(buku.synopsis)}</p>
        <blockquote>
          <p>“${aman(ulasan.comment)}”</p>
          <footer>${aman(ulasan.name)}, pembaca &middot; ulasan contoh</footer>
        </blockquote>
        <div class="featured-actions">
          <a class="btn-book btn-light" href="${DataBuku.urlDetail(buku)}">Lihat Detail</a>
          <button type="button" class="wl-text-btn" data-wishlist-toggle
                  data-book-key="${aman(DataBuku.kunci(buku))}" aria-pressed="false">
            <i class="bi bi-heart" aria-hidden="true"></i><i class="bi bi-heart-fill" aria-hidden="true"></i>
            <span class="wl-label-off">Simpan ke Wishlist</span>
            <span class="wl-label-on">Tersimpan</span>
          </button>
        </div>
      </div>`;
  }

  function tampilkanDaftarGenre() {
    const wadah = document.getElementById("genreList");
    const baris = DataBuku.daftarGenre().map((genre) => `
      <a class="genre-row" href="catalog.html?genre=${encodeURIComponent(genre.nama)}">
        <span>${aman(genre.nama)}</span>
        <span class="genre-count">${genre.jumlah} novel <i class="bi bi-arrow-right" aria-hidden="true"></i></span>
      </a>`);

    wadah.innerHTML = baris.join("");
  }

  tampilkanStatistik();
  tampilkanBukuPilihan();
  tampilkanRekomendasi();
  tampilkanDaftarGenre();
  Wishlist.sinkronkanTombol();
})();
