// Wishlist, toast, dan tombol hati. Dipakai di semua halaman.
// Skrip ini harus dimuat setelah books-data.js dan book-card.js.
(function () {
  "use strict";

  const KUNCI_STORAGE = "bookspace_wishlist";

  // ---------- simpan & baca localStorage ----------

  function samakanFormat(id) {
    return String(id || "").trim().toLowerCase();
  }

  function bacaDaftar() {
    try {
      const daftar = JSON.parse(localStorage.getItem(KUNCI_STORAGE) || "[]");
      return Array.isArray(daftar) ? daftar : [];
    } catch (error) {
      return [];
    }
  }

  // return false kalau browser menolak menyimpan
  function simpanDaftar(daftar) {
    try {
      localStorage.setItem(KUNCI_STORAGE, JSON.stringify(daftar));
      return true;
    } catch (error) {
      return false;
    }
  }

  const penyimpanan = {
    ambil: bacaDaftar,

    jumlah() {
      return bacaDaftar().length;
    },

    sudahAda(kunci) {
      return bacaDaftar().some((item) => samakanFormat(item.id) === samakanFormat(kunci));
    },

    tambah(buku) {
      const kunci = DataBuku.kunci(buku);
      if (penyimpanan.sudahAda(kunci)) return false;

      const daftar = bacaDaftar();
      daftar.push({
        id: samakanFormat(kunci),
        title: buku.title,
        author: buku.author,
        cover: buku.image
      });
      return simpanDaftar(daftar);
    },

    hapus(kunci) {
      const daftarLama = bacaDaftar();
      const daftarBaru = daftarLama.filter((item) => samakanFormat(item.id) !== samakanFormat(kunci));
      if (daftarBaru.length === daftarLama.length) return false;
      return simpanDaftar(daftarBaru);
    }
  };

  // ---------- toast ----------

  function ambilWadahToast() {
    let wadah = document.getElementById("bkToastRegion");
    if (!wadah) {
      wadah = document.createElement("div");
      wadah.id = "bkToastRegion";
      wadah.className = "bk-toast-region";
      wadah.setAttribute("role", "status");
      wadah.setAttribute("aria-live", "polite");
      document.body.appendChild(wadah);
    }
    return wadah;
  }

  // tautan = { href, label } (opsional)
  function tampilkanToast(pesan, tautan) {
    const wadah = ambilWadahToast();
    const toast = document.createElement("div");
    toast.className = "bk-toast";

    const teks = document.createElement("span");
    teks.textContent = pesan;
    toast.appendChild(teks);

    if (tautan) {
      const link = document.createElement("a");
      link.href = tautan.href;
      link.textContent = tautan.label;
      toast.appendChild(link);
    }

    wadah.appendChild(toast);

    // maksimal 3 toast di layar
    while (wadah.children.length > 3) {
      wadah.removeChild(wadah.firstChild);
    }

    setTimeout(() => {
      toast.classList.add("is-leaving");
      setTimeout(() => toast.remove(), 250);
    }, 2800);
  }

  // ---------- angka di navbar ----------

  function perbaruiJumlahNavbar() {
    document.querySelectorAll("[data-wishlist-count]").forEach((el) => {
      el.textContent = penyimpanan.jumlah();
    });
  }

  // ---------- tombol hati ----------

  // ikon hati kosong/penuh diatur CSS berdasarkan aria-pressed
  function sinkronkanTombol(area) {
    const tombolTombol = (area || document).querySelectorAll("[data-wishlist-toggle]");
    tombolTombol.forEach((tombol) => {
      const tersimpan = penyimpanan.sudahAda(tombol.dataset.bookKey);
      tombol.setAttribute("aria-pressed", String(tersimpan));
    });
  }

  function kabarkanPerubahan() {
    window.dispatchEvent(new CustomEvent("wishlist:berubah"));
  }

  function ubahStatusWishlist(tombol) {
    const kunci = tombol.dataset.bookKey;
    const buku = DataBuku.cariDariKunci(kunci);
    const judul = buku ? buku.title : kunci.split("::")[0];

    if (penyimpanan.sudahAda(kunci)) {
      if (penyimpanan.hapus(kunci)) {
        tampilkanToast("“" + judul + "” sudah dihapus dari wishlist.");
      }
    } else if (buku && penyimpanan.tambah(buku)) {
      tampilkanToast("“" + judul + "” masuk wishlist.", { href: "wishlist.html", label: "Lihat" });
    } else {
      tampilkanToast("Wishlist nggak bisa disimpan di browser ini.");
      return;
    }

    perbaruiJumlahNavbar();
    sinkronkanTombol();
    kabarkanPerubahan();
  }

  // satu listener di document, jadi tombol yang dibuat belakangan juga ikut jalan
  document.addEventListener("click", (event) => {
    const tombol = event.target.closest("[data-wishlist-toggle]");
    if (tombol) ubahStatusWishlist(tombol);
  });

  // kalau wishlist diubah dari tab lain
  window.addEventListener("storage", (event) => {
    if (event.key === KUNCI_STORAGE || event.key === null) {
      perbaruiJumlahNavbar();
      sinkronkanTombol();
      kabarkanPerubahan();
    }
  });

  // ---------- halaman wishlist.html ----------

  // kalau buku sudah tidak ada di katalog, pakai data yang tersimpan
  function bukuDariItemTersimpan(item) {
    const bukuKatalog = DataBuku.cariDariKunci(item.id);
    if (bukuKatalog) return bukuKatalog;

    return {
      title: item.title,
      author: item.author || "",
      image: item.cover,
      genre: "",
      year: "",
      rating: 0,
      reviewCount: 0
    };
  }

  function tampilkanHalamanWishlist() {
    const daftarEl = document.getElementById("wl-list");
    if (!daftarEl) return;

    const pesanKosong = document.getElementById("wl-empty");
    const teksJumlah = document.getElementById("wl-count");
    const itemTersimpan = penyimpanan.ambil();

    pesanKosong.hidden = itemTersimpan.length > 0;
    teksJumlah.textContent = itemTersimpan.length ? itemTersimpan.length + " buku tersimpan" : "";

    const kartu = itemTersimpan.map((item) => KartuBuku.buatHtml(bukuDariItemTersimpan(item)));
    daftarEl.innerHTML = kartu.join("");

    sinkronkanTombol(daftarEl);
  }

  window.addEventListener("wishlist:berubah", tampilkanHalamanWishlist);

  // dipakai skrip halaman lain
  window.Wishlist = { sinkronkanTombol, tampilkanToast };

  perbaruiJumlahNavbar();
  sinkronkanTombol();
  tampilkanHalamanWishlist();
})();
