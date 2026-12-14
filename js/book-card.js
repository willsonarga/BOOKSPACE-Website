// Template kartu buku, dipakai di beranda, katalog, wishlist, dan detail.
// KartuBuku.buatHtml(buku) mengembalikan string HTML satu kartu.
const KartuBuku = {
  buatHtml(buku) {
    const aman = DataBuku.amankanTeks;
    const kunci = aman(DataBuku.kunci(buku));
    const penanda = DataBuku.penanda(buku);
    const url = DataBuku.urlDetail(buku);
    const adaRating = Number(buku.rating) > 0;

    return `
      <article class="book-card">
        <div class="book-cover">
          <a href="${url}" tabindex="-1" aria-hidden="true">
            <img class="js-cover" src="${aman(buku.image)}" alt="Sampul ${aman(buku.title)}" loading="lazy">
          </a>
          ${penanda ? `<span class="book-badge">${aman(penanda)}</span>` : ""}

          <button type="button" class="wl-heart" data-wishlist-toggle data-book-key="${kunci}"
                  aria-pressed="false" aria-label="Simpan ${aman(buku.title)} ke wishlist">
            <i class="bi bi-heart" aria-hidden="true"></i>
            <i class="bi bi-heart-fill" aria-hidden="true"></i>
          </button>
        </div>

        <div class="book-meta">
          <h3><a href="${url}">${aman(buku.title)}</a></h3>
          <p class="book-author">${aman(buku.author)}</p>
          <p class="book-facts">
            ${buku.genre ? `<span>${aman(buku.genre)}</span>` : ""}
            ${buku.year ? `<span>${aman(buku.year)}</span>` : ""}
          </p>
          ${adaRating ? `
          <p class="book-rating" aria-label="Rating ${buku.rating} dari 5, ${buku.reviewCount} ulasan">
            <span class="star" aria-hidden="true">★</span>
            <strong>${Number(buku.rating).toFixed(1)}</strong>
            <small>(${buku.reviewCount} ulasan)</small>
          </p>` : ""}
        </div>
      </article>`;
  }
};
