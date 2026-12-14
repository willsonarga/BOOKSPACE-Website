// Halaman detail buku. Buku dipilih lewat URL: detail.html?title=...&author=...
(function () {
  "use strict";
  const aman = DataBuku.amankanTeks;
  const wadahDetail = document.getElementById("bookDetail");
  const KUNCI_ULASAN = "bookspace_reviews";

  const paramUrl = new URLSearchParams(window.location.search);
  const judulDicari = paramUrl.get("title");
  const penulisDicari = paramUrl.get("author");
  const buku = dataBuku.find((b) => b.title === judulDicari && (!penulisDicari || b.author === penulisDicari));

  // ---------- ulasan di localStorage ----------

  function bacaSemuaUlasan() {
    try {
      return JSON.parse(localStorage.getItem(KUNCI_ULASAN) || "{}");
    } catch (error) {
      return {};
    }
  }

  function ambilUlasanSendiri(kunciBuku) {
    const semua = bacaSemuaUlasan();
    return Array.isArray(semua[kunciBuku]) ? semua[kunciBuku] : [];
  }

  function simpanUlasan(kunciBuku, ulasanBaru) {
    try {
      const semua = bacaSemuaUlasan();
      if (!Array.isArray(semua[kunciBuku])) semua[kunciBuku] = [];
      semua[kunciBuku].unshift(ulasanBaru); // yang terbaru di atas
      localStorage.setItem(KUNCI_ULASAN, JSON.stringify(semua));
      return true;
    } catch (error) {
      return false;
    }
  }

  function buatBintang(jumlah) {
    return "★".repeat(jumlah) + "☆".repeat(5 - jumlah);
  }

  function buatHtmlUlasan(ulasan) {
    return `
      <article class="review-item">
        <div class="review-stars" aria-label="${ulasan.rating} dari 5 bintang">${buatBintang(ulasan.rating)}</div>
        <p>“${aman(ulasan.comment)}”</p>
        <strong>${aman(ulasan.name)}</strong>
        <small>${aman(ulasan.date || "Ulasan contoh")}</small>
      </article>`;
  }

  function tampilkanUlasan() {
    const ulasanSendiri = ambilUlasanSendiri(DataBuku.kunci(buku));
    const ulasanContoh = ULASAN_CONTOH[buku.genre] || ULASAN_CONTOH.Drama;
    const semuaUlasan = ulasanSendiri.concat(ulasanContoh);

    document.getElementById("reviewList").innerHTML = semuaUlasan.map(buatHtmlUlasan).join("");
    document.getElementById("totalReviewCount").textContent =
      `${buku.reviewCount + ulasanSendiri.length} ulasan`;
  }

  // ---------- formulir ulasan ----------

  function aturFormUlasan() {
    const form = document.getElementById("reviewForm");
    const inputRating = document.getElementById("selectedRatingValue");
    const tombolBintang = form.querySelectorAll(".rating-choice");
    const pesanError = document.getElementById("ratingFeedback");

    // warnai bintang dari 1 sampai nilai yang dipilih
    function warnaiBintang(nilai) {
      tombolBintang.forEach((tombol) => {
        const nomor = Number(tombol.dataset.rating);
        tombol.classList.toggle("selected", nomor <= nilai);
        tombol.setAttribute("aria-pressed", String(nomor === nilai));
      });
    }

    tombolBintang.forEach((tombol) => {
      tombol.addEventListener("click", () => {
        inputRating.value = tombol.dataset.rating;
        warnaiBintang(Number(tombol.dataset.rating));
      });
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const nama = document.getElementById("reviewerName").value.trim();
      const komentar = document.getElementById("reviewerComment").value.trim();
      if (!nama || !komentar) return;

      const tanggal = new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
      const ulasanBaru = {
        name: nama,
        comment: komentar,
        date: tanggal,
        rating: Number(inputRating.value) || 5
      };

      if (!simpanUlasan(DataBuku.kunci(buku), ulasanBaru)) {
        pesanError.textContent = "Ulasan nggak bisa disimpan di browser ini.";
        return;
      }

      tampilkanUlasan();
      form.reset();
      inputRating.value = "5";
      warnaiBintang(5);
      pesanError.textContent = "";
      Wishlist.tampilkanToast("Makasih, ulasanmu sudah masuk!");
    });

    warnaiBintang(5);
  }

  // ---------- isi halaman ----------

  function buatBarisInfo() {
    const baris = [
      ["Penulis", buku.author],
      ["Genre", buku.genre],
      ["Penerbit", buku.publisher],
      ["Tahun terbit", buku.year],
      ["Jumlah halaman", buku.pages]
    ];

    // baris yang datanya kosong dilewati
    return baris
      .filter((b) => b[1])
      .map((b) => `<div><dt>${b[0]}</dt><dd>${aman(b[1])}</dd></div>`)
      .join("");
  }

  function buatTombolBintang() {
    return [1, 2, 3, 4, 5].map((n) =>
      `<button type="button" class="rating-choice" data-rating="${n}" aria-label="${n} bintang" aria-pressed="false">★</button>`
    ).join("");
  }

  function buatBagianBukuLain() {
    const bukuLain = dataBuku
      .filter((b) => b.author === buku.author && b.title !== buku.title)
      .slice(0, 4);
    if (bukuLain.length === 0) return "";

    return `
    <section class="detail-section">
      <h2>Buku Lain dari ${aman(buku.author)}</h2>
      <div class="book-grid book-grid-4">${bukuLain.map((b) => KartuBuku.buatHtml(b)).join("")}</div>
    </section>`;
  }

  function tampilkanBukuTidakDitemukan() {
    wadahDetail.innerHTML = `
      <div class="detail-not-found">
        <h1>Bukunya nggak ketemu</h1>
        <p>Buku yang kamu cari belum ada di katalog.</p>
        <a href="catalog.html" class="btn-book">Kembali ke Katalog</a>
      </div>`;
  }

  function tampilkanDetailBuku() {
    const penanda = DataBuku.penanda(buku);

    wadahDetail.innerHTML = `
    <section class="detail-wrapper">
      <div class="detail-cover">
        <img class="js-cover" src="${aman(buku.image)}" alt="Sampul ${aman(buku.title)}">
      </div>

      <div class="detail-content">
        <p class="detail-genre">${aman(buku.genre)}${penanda ? ` &middot; <b>${aman(penanda)}</b>` : ""}</p>
        <h1>${aman(buku.title)}</h1>
        <p class="detail-author">Oleh ${aman(buku.author)}</p>

        <p class="rating-summary">
          <span class="rating-stars" aria-hidden="true">★</span>
          <strong>${buku.rating.toFixed(1)}/5</strong>
          <span id="totalReviewCount">${buku.reviewCount} ulasan</span>
        </p>

        <h2>Sinopsis</h2>
        <p class="detail-synopsis">${aman(buku.synopsis)}</p>

        <dl class="detail-info">${buatBarisInfo()}</dl>

        <div class="detail-actions">
          <button type="button" class="wl-text-btn wl-text-btn-lg" data-wishlist-toggle
                  data-book-key="${aman(DataBuku.kunci(buku))}" aria-pressed="false">
            <i class="bi bi-heart" aria-hidden="true"></i><i class="bi bi-heart-fill" aria-hidden="true"></i>
            <span class="wl-label-off">Simpan ke Wishlist</span>
            <span class="wl-label-on">Tersimpan di Wishlist</span>
          </button>
          <a href="catalog.html" class="detail-back"><i class="bi bi-arrow-left" aria-hidden="true"></i> Kembali ke katalog</a>
        </div>
      </div>
    </section>

    <section class="detail-section">
      <h2>Ulasan Pembaca</h2>
      <p class="detail-note">Catatan: rating dan ulasan di sini cuma data contoh buat demo.</p>
      <div class="review-list" id="reviewList"></div>
    </section>

    <section class="detail-section">
      <h2>Tulis Ulasan</h2>
      <form id="reviewForm" class="review-form">
        <div class="mb-3">
          <label for="reviewerName" class="form-label">Nama</label>
          <input type="text" id="reviewerName" class="form-control" placeholder="Nama kamu" required>
        </div>
        <div class="mb-3">
          <span class="form-label d-block">Rating</span>
          <div class="rating-input" role="group" aria-label="Pilih rating satu sampai lima bintang">
            ${buatTombolBintang()}
          </div>
          <input type="hidden" id="selectedRatingValue" value="5">
        </div>
        <div class="mb-3">
          <label for="reviewerComment" class="form-label">Ulasan singkat</label>
          <textarea id="reviewerComment" class="form-control" rows="3" placeholder="Ceritain kesanmu setelah baca buku ini..." required></textarea>
        </div>
        <button type="submit" class="btn-book">Kirim Ulasan</button>
        <p id="ratingFeedback" class="rating-feedback" aria-live="polite"></p>
      </form>
    </section>

    ${buatBagianBukuLain()}`;

    document.title = `${buku.title} | BOOKSPACE`;
    tampilkanUlasan();
    aturFormUlasan();
    Wishlist.sinkronkanTombol();
  }

  if (buku) {
    tampilkanDetailBuku();
  } else {
    tampilkanBukuTidakDitemukan();
  }
})();
