// =====================================
// BOOKSPACE - DATA KATALOG BUKU
// =====================================

const books = [
  { title: "Laut Bercerita", author: "Leila S. Chudori", genre: "Drama", image: "images/laut-bercerita.jpg" },
  { title: "Bumi", author: "Tere Liye", genre: "Fantasi", image: "images/bumi.jpg" },
  { title: "Bulan", author: "Tere Liye", genre: "Fantasi", image: "images/bulan.jpg" },
  { title: "Hujan", author: "Tere Liye", genre: "Drama", image: "images/hujan.jpg" },
  { title: "Tentang Kamu", author: "Tere Liye", genre: "Drama", image: "images/tentang_kamu.jpg" },
  { title: "Seporsi Mie Ayam Sebelum Mati", author: "Brian Khrisna", genre: "Drama", image: "images/seporsi-mie-ayam.jpg" },
  { title: "Home Sweet Loan", author: "Almira Bastari", genre: "Romansa", image: "images/home_sweet_loan.jpg" },
  { title: "Perahu Kertas", author: "Dee Lestari", genre: "Romansa", image: "images/perahu_kertas.jpg" },
  { title: "Dilan 1990", author: "Pidi Baiq", genre: "Romansa", image: "images/dilan-1990.jpg" },
  { title: "Geez & Ann", author: "Rintik Sedu", genre: "Romansa", image: "images/gezz_ann.jpg" },
  { title: "Laskar Pelangi", author: "Andrea Hirata", genre: "Drama", image: "images/laskar-pelangi.jpg" },
  { title: "Sang Pemimpi", author: "Andrea Hirata", genre: "Drama", image: "images/sang_pemimpi.jpg" },
  { title: "Bumi Manusia", author: "Pramoedya Ananta Toer", genre: "Sastra", image: "images/bumi-manusia.jpg" },
  { title: "Cantik Itu Luka", author: "Eka Kurniawan", genre: "Sastra", image: "images/cantik_itu_luka.jpg" },
  { title: "Aroma Karsa", author: "Dee Lestari", genre: "Misteri", image: "images/aroma_krasa.jpg" },
  { title: "Negeri 5 Menara", author: "Ahmad Fuadi", genre: "Drama", image: "images/negri-5-menara.jpg" },
  { title: "Ronggeng Dukuh Paruk", author: "Ahmad Tohari", genre: "Sastra", image: "images/ronggeng_dukuh_paruk.jpg" },
  { title: "Ayat-Ayat Cinta", author: "Habiburrahman El Shirazy", genre: "Romansa", image: "images/ayat_ayat_cinta.jpg" },
  { title: "5 cm", author: "Donny Dhirgantoro", genre: "Petualangan", image: "images/5cm.jpg" },
  { title: "Matahari", author: "Tere Liye", genre: "Fantasi", image: "images/matahari.jpg" },
  { title: "Bintang", author: "Tere Liye", genre: "Fantasi", image: "images/bintang.jpg" },
  { title: "Komet", author: "Tere Liye", genre: "Fantasi", image: "images/komet.jpg" },
  { title: "Komet Minor", author: "Tere Liye", genre: "Fantasi", image: "images/komet-minor.jpg" },
  { title: "Di Tanah Lada", author: "Ziggy Zezsyazeoviennazabrizkie", genre: "Drama", image: "images/ditanah_lada.jpg" },
  { title: "Pulang", author: "Tere Liye", genre: "Drama", image: "images/pulang.jpg" },
  { title: "Pergi", author: "Tere Liye", genre: "Petualangan", image: "images/pergi.jpg" },
  { title: "Rindu", author: "Tere Liye", genre: "Drama", image: "images/rindu.jpg" },
  { title: "Janji", author: "Tere Liye", genre: "Drama", image: "images/janji.jpg" },
  { title: "Funiculi Funicula", author: "Toshikazu Kawaguchi", genre: "Drama", image: "images/funicula_funicula.jpg" },
  { title: "Perpustakaan Tengah Malam", author: "Matt Haig", genre: "Fantasi", image: "images/perpustakaan.jpg" },
  { title: "Mariposa", author: "Luluk HF", genre: "Romansa", image: "images/mariposa.jpg" },
  { title: "Imperfect", author: "Meira Anastasia", genre: "Drama", image: "images/imperfect.jpg" },
  { title: "Danur", author: "Risa Saraswati", genre: "Horor", image: "images/danur.jpg" },
  { title: "KKN di Desa Penari", author: "SimpleMan", genre: "Horor", image: "images/kkn.jpg" },
  { title: "Pulang-Pergi", author: "Tere Liye", genre: "Petualangan", image: "images/pp.jpg" },
  { title: "Hati Suhita", author: "Khilma Anis", genre: "Romansa", image: "images/hati_suhita.jpg" },
  { title: "Garis Waktu", author: "Fiersa Besari", genre: "Romansa", image: "images/garis_waktu.jpg" },
  { title: "Konspirasi Alam Semesta", author: "Fiersa Besari", genre: "Romansa", image: "images/konspirasi.jpg" },
  { title: "Sunset Bersama Rosie", author: "Tere Liye", genre: "Drama", image: "images/sunset.jpg" },
  { title: "Negeri Para Bedebah", author: "Tere Liye", genre: "Misteri", image: "images/negeri_para_bedebah.jpg" },
  { title: "Selamat Tinggal", author: "Tere Liye", genre: "Drama", image: "images/st.jpg" },
  { title: "Pulang", author: "Leila S. Chudori", genre: "Drama", image: "images/pulangls.jpg" },
  { title: "Amba", author: "Laksmi Pamuntjak", genre: "Sastra", image: "images/amba.jpg" },
  { title: "Lelaki Harimau", author: "Eka Kurniawan", genre: "Sastra", image: "images/lh.jpg" },
  { title: "Rara Mendut", author: "Y.B. Mangunwijaya", genre: "Sastra", image: "images/rara_mendut.jpg" },
  { title: "Sabtu Bersama Bapak", author: "Adhitya Mulya", genre: "Drama", image: "images/sabtu.jpg" },
  { title: "Nanti Kita Cerita Tentang Hari Ini", author: "Marchella FP", genre: "Drama", image: "images/nanti_kita_cerita.jpg" },
  { title: "Kata", author: "Rintik Sedu", genre: "Romansa", image: "images/kata.jpg" },
  { title: "Kisah Tanah Jawa", author: "Tim Kisah Tanah Jawa", genre: "Horor", image: "images/kisah_tanah_jawa.jpg" },
  { title: "Sewu Dino", author: "SimpleMan", genre: "Horor", image: "images/sewu_dino.jpg" }
];

// =====================================
// MENGAMBIL ELEMEN HTML
// =====================================

const bookList = document.getElementById("bookList");
const searchInput = document.getElementById("searchBook");
const filterButtons = document.querySelectorAll(".filter-btn");
const countText = document.getElementById("bookCount");
const emptyMessage = document.getElementById("emptyMessage");

let activeGenre = "Semua";

// =====================================
// MENAMPILKAN BUKU
// =====================================

function renderBooks() {
  const keyword = searchInput.value.toLowerCase().trim();

  const filteredBooks = books.filter(book => {
    const matchText =
      book.title.toLowerCase().includes(keyword) ||
      book.author.toLowerCase().includes(keyword);

    const matchGenre =
      activeGenre === "Semua" || book.genre === activeGenre;

    return matchText && matchGenre;
  });

  bookList.innerHTML = "";

  countText.textContent = `${filteredBooks.length} novel ditemukan`;

  emptyMessage.classList.toggle("d-none", filteredBooks.length !== 0);

  filteredBooks.forEach(book => {
    const card = document.createElement("div");
    card.className = "col-6 col-md-4 col-lg-3 book-item";

    card.innerHTML = `
      <div class="book-card h-100">
        <div class="book-image">
          <img
            src="${book.image}"
            alt="Sampul ${book.title}"
            loading="lazy"
            onerror="this.onerror=null;this.src='https://placehold.co/300x450/F2E8E2/705B52?text=Cover+Unavailable';"
          >
        </div>

        <div class="book-info">
          <span class="book-genre">${book.genre}</span>
          <h5>${book.title}</h5>
          <p>${book.author}</p>
          <a href="detail.html" class="book-detail-link">Lihat Detail</a>
        </div>
      </div>
    `;

    bookList.appendChild(card);
  });
}

// =====================================
// PENCARIAN BUKU
// =====================================

searchInput.addEventListener("input", renderBooks);

// =====================================
// FILTER GENRE
// =====================================

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(btn => btn.classList.remove("active"));

    button.classList.add("active");

    activeGenre = button.dataset.genre;

    renderBooks();
  });
});

// =====================================
// TAMPILKAN KATALOG SAAT HALAMAN DIBUKA
// =====================================

renderBooks();