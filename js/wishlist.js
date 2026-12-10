(function () {
  'use strict';

  var STORAGE_KEY = 'bookspace_wishlist';

  function readWishlist() {
    var value = window.localStorage.getItem(STORAGE_KEY);
    if (!value) return [];

    var books = JSON.parse(value);
    if (!Array.isArray(books)) {
      throw new Error('Data wishlist tidak valid.');
    }

    return books;
  }

  function writeWishlist(books) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
  }

  function getBookId(id, title) {
    return String(id || title || '').trim().toLowerCase();
  }

  function normalizeBook(book) {
    if (!book || typeof book !== 'object' || !book.title) {
      throw new Error('Data buku tidak lengkap.');
    }

    var title = String(book.title).trim();
    var id = getBookId(book.id, title);
    if (!title || !id) {
      throw new Error('Buku harus memiliki judul dan ID yang valid.');
    }

    return {
      id: id,
      title: title,
      author: book.author ? String(book.author).trim() : '',
      cover: book.cover ? String(book.cover) : ''
    };
  }

  function showStatus(message, isError) {
    var status = document.getElementById('wl-status');
    if (!status) return;

    status.textContent = message;
    status.classList.toggle('wl-error', Boolean(isError));
  }

  window.BookSpaceWishlist = {
    get: readWishlist,
    has: function (id) {
      var bookId = getBookId(id);
      return readWishlist().some(function (book) {
        return getBookId(book.id, book.title) === bookId;
      });
    },
    add: function (book) {
      var item = normalizeBook(book);
      var books = readWishlist();
      if (books.some(function (savedBook) {
        return getBookId(savedBook.id, savedBook.title) === item.id;
      })) {
        return false;
      }

      books.push(item);
      writeWishlist(books);
      return true;
    },
    remove: function (id) {
      var bookId = getBookId(id);
      var books = readWishlist();
      var remaining = books.filter(function (book) {
        return getBookId(book.id, book.title) !== bookId;
      });

      if (remaining.length !== books.length) writeWishlist(remaining);
      return remaining.length !== books.length;
    }
  };

  function renderWishlist() {
    var list = document.getElementById('wl-list');
    if (!list) return;

    var empty = document.getElementById('wl-empty');
    var count = document.getElementById('wl-count');
    if (!empty || !count) {
      throw new Error('Elemen wishlist tidak lengkap pada halaman.');
    }

    var books = window.BookSpaceWishlist.get();
    list.textContent = '';
    empty.hidden = books.length > 0;
    count.textContent = books.length ? books.length + ' buku tersimpan' : '';
    showStatus('', false);

    books.forEach(function (book) {
      if (!book || !book.title) {
        throw new Error('Ada data buku yang tidak valid di wishlist.');
      }

      var card = document.createElement('article');
      card.className = 'wl-card';

      var image = document.createElement('img');
      image.src = book.cover || 'images/placeholder.jpg';
      image.alt = 'Sampul ' + book.title;
      image.loading = 'lazy';
      image.addEventListener('error', function () {
        image.hidden = true;
      });

      var body = document.createElement('div');
      body.className = 'wl-card-body';

      var title = document.createElement('h3');
      title.textContent = book.title;

      var author = document.createElement('p');
      author.textContent = book.author || 'Penulis tidak diketahui';

      var removeButton = document.createElement('button');
      removeButton.className = 'wl-remove';
      removeButton.type = 'button';
      removeButton.textContent = 'Hapus dari wishlist';
      removeButton.addEventListener('click', function () {
        try {
          window.BookSpaceWishlist.remove(book.id || book.title);
          renderWishlist();
        } catch (error) {
          showStatus('Wishlist gagal diperbarui: ' + error.message, true);
        }
      });

      body.append(title, author, removeButton);
      card.append(image, body);
      list.appendChild(card);
    });
  }

  function setupCatalogButtons() {
    document.querySelectorAll('.book').forEach(function (card) {
      var titleElement = card.querySelector('h3');
      if (!titleElement || card.querySelector('.wl-toggle')) return;

      var authorElement = card.querySelector('p');
      var coverElement = card.querySelector('img');
      var title = titleElement.textContent.trim();
      var book = {
        id: getBookId(card.getAttribute('data-book-id'), title),
        title: title,
        author: authorElement ? authorElement.textContent.trim() : '',
        cover: coverElement ? coverElement.getAttribute('src') : ''
      };

      var button = document.createElement('button');
      button.className = 'wl-toggle';
      button.type = 'button';

      function updateButton() {
        var saved = window.BookSpaceWishlist.has(book.id);
        button.textContent = saved ? '♥ Tersimpan' : '♡ Simpan ke wishlist';
        button.setAttribute('aria-pressed', String(saved));
      }

      button.addEventListener('click', function () {
        try {
          if (window.BookSpaceWishlist.has(book.id)) {
            window.BookSpaceWishlist.remove(book.id);
            showStatus('Buku dihapus dari wishlist.', false);
          } else {
            window.BookSpaceWishlist.add(book);
            showStatus('Buku ditambahkan ke wishlist.', false);
          }
          updateButton();
        } catch (error) {
          showStatus('Wishlist gagal diperbarui: ' + error.message, true);
        }
      });

      card.appendChild(button);
      try {
        updateButton();
      } catch (error) {
        button.disabled = true;
        showStatus('Wishlist tidak dapat dimuat: ' + error.message, true);
      }
    });
  }

  try {
    renderWishlist();
    setupCatalogButtons();
  } catch (error) {
    showStatus('Wishlist tidak dapat dimuat: ' + error.message, true);
  }

  window.addEventListener('storage', function (event) {
    if (event.key !== STORAGE_KEY && event.key !== null) return;

    try {
      renderWishlist();
      document.querySelectorAll('.book').forEach(function (card) {
        var button = card.querySelector('.wl-toggle');
        var titleElement = card.querySelector('h3');
        if (!button || !titleElement) return;

        var id = getBookId(card.getAttribute('data-book-id'), titleElement.textContent);
        var saved = window.BookSpaceWishlist.has(id);
        button.textContent = saved ? '♥ Tersimpan' : '♡ Simpan ke wishlist';
        button.setAttribute('aria-pressed', String(saved));
      });
    } catch (error) {
      showStatus('Wishlist gagal diperbarui: ' + error.message, true);
    }
  });
})();
