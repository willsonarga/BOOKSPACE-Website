/* Wishlist - BookSpace. Data disimpan di localStorage.
   Bisa dipakai sebagai file terpisah, atau tempel isinya ke js/main.js. */
(function () {
  var KEY = 'bookspace_wishlist';

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; }
    catch (e) { return []; }
  }
  function save(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {}
  }

  // API untuk halaman katalog: BookSpaceWishlist.add({id,title,author,cover})
  window.BookSpaceWishlist = {
    get: load,
    has: function (id) { return load().some(function (b) { return b.id === id; }); },
    add: function (book) {
      var list = load();
      if (!list.some(function (b) { return b.id === book.id; })) { list.push(book); save(list); }
    },
    remove: function (id) { save(load().filter(function (b) { return b.id !== id; })); }
  };

  var listEl = document.getElementById('wl-list');
  if (!listEl) return; // bukan halaman wishlist
  var emptyEl = document.getElementById('wl-empty');
  var countEl = document.getElementById('wl-count');

  function render() {
    var books = load();
    listEl.innerHTML = '';
    emptyEl.hidden = books.length > 0;
    countEl.textContent = books.length ? books.length + ' buku tersimpan' : '';

    books.forEach(function (b) {
      var card = document.createElement('article');
      card.className = 'wl-card';

      var img = document.createElement('img');
      img.src = b.cover || 'images/placeholder.jpg';
      img.alt = 'Sampul ' + b.title;

      var body = document.createElement('div');
      body.className = 'wl-card-body';
      var h = document.createElement('h3'); h.textContent = b.title;
      var p = document.createElement('p'); p.textContent = b.author || '';
      var btn = document.createElement('button');
      btn.className = 'wl-remove'; btn.type = 'button';
      btn.textContent = 'Hapus dari wishlist';
      btn.addEventListener('click', function () {
        window.BookSpaceWishlist.remove(b.id);
        render();
      });

      body.append(h, p, btn);
      card.append(img, body);
      listEl.appendChild(card);
    });
  }
  render();
})();
