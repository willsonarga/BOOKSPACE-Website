// Halaman katalog: cari, filter genre, urutkan.
(function () {
  "use strict";

  const daftarBukuEl = document.getElementById("bookList");
  const inputCari = document.getElementById("searchBook");
  const pilihanUrutan = document.getElementById("sortBook");
  const filterGenreEl = document.getElementById("genreFilter");
  const teksJumlah = document.getElementById("bookCount");
  const pesanKosong = document.getElementById("emptyMessage");

  // nilai awal bisa dari URL, mis. catalog.html?genre=Drama&q=tere
  const paramUrl = new URLSearchParams(window.location.search);
  const filter = {
    kataKunci: (paramUrl.get("q") || "").trim(),
    genre: "Semua",
    urutan: "terbaru"
  };

  // tahun terbit terbaru dulu, buku tanpa tahun di paling akhir
  function urutkanTerbaru(a, b) {
    const tahunA = Number(a.year) || 0;
    const tahunB = Number(b.year) || 0;
    return (tahunB - tahunA) || (b.rating - a.rating);
  }

  function urutkanJudul(a, b) {
    return a.title.localeCompare(b.title, "id");
  }

  // kalau rating sama, yang ulasannya lebih banyak di atas
  function urutkanRating(a, b) {
    return (b.rating - a.rating) || (b.reviewCount - a.reviewCount);
  }

  const caraUrut = {
    terbaru: urutkanTerbaru,
    judul: urutkanJudul,
    rating: urutkanRating
  };

  function cocokDenganFilter(buku) {
    const kataKunci = filter.kataKunci.toLowerCase();
    const cocokJudul = buku.title.toLowerCase().includes(kataKunci);
    const cocokPenulis = buku.author.toLowerCase().includes(kataKunci);
    const cocokGenre = filter.genre === "Semua" || buku.genre === filter.genre;
    return (cocokJudul || cocokPenulis) && cocokGenre;
  }

  function buatTombolGenre() {
    const genreAda = DataBuku.daftarGenre();
    const semuaGenre = [{ nama: "Semua", jumlah: dataBuku.length }].concat(genreAda);

    // pakai genre dari URL kalau ada di daftar
    const genreDariUrl = (paramUrl.get("genre") || "").toLowerCase();
    const genreCocok = genreAda.find((g) => g.nama.toLowerCase() === genreDariUrl);
    if (genreCocok) filter.genre = genreCocok.nama;

    filterGenreEl.innerHTML = semuaGenre.map((genre) => `
      <button type="button" class="filter-btn" data-genre="${genre.nama}"
              aria-pressed="${genre.nama === filter.genre}">${genre.nama} <span>${genre.jumlah}</span></button>
    `).join("");
  }

  function buatTeksJumlah(jumlahHasil) {
    let teks = `Ketemu ${jumlahHasil} dari ${dataBuku.length} novel`;
    if (filter.kataKunci) teks += ` untuk “${filter.kataKunci}”`;
    if (filter.genre !== "Semua") teks += ` di genre ${filter.genre}`;
    return teks;
  }

  function tampilkanDaftarBuku() {
    const hasil = dataBuku.filter(cocokDenganFilter).sort(caraUrut[filter.urutan]);

    daftarBukuEl.innerHTML = hasil.map((buku) => KartuBuku.buatHtml(buku)).join("");
    Wishlist.sinkronkanTombol(daftarBukuEl);

    teksJumlah.textContent = buatTeksJumlah(hasil.length);
    pesanKosong.hidden = hasil.length !== 0;
  }

  inputCari.addEventListener("input", () => {
    filter.kataKunci = inputCari.value.trim();
    tampilkanDaftarBuku();
  });

  pilihanUrutan.addEventListener("change", () => {
    filter.urutan = pilihanUrutan.value;
    tampilkanDaftarBuku();
  });

  filterGenreEl.addEventListener("click", (event) => {
    const tombolDiklik = event.target.closest(".filter-btn");
    if (!tombolDiklik) return;

    filter.genre = tombolDiklik.dataset.genre;
    filterGenreEl.querySelectorAll(".filter-btn").forEach((tombol) => {
      tombol.setAttribute("aria-pressed", String(tombol === tombolDiklik));
    });
    tampilkanDaftarBuku();
  });

  inputCari.value = filter.kataKunci;
  buatTombolGenre();
  tampilkanDaftarBuku();
})();
