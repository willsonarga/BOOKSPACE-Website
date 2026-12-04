const searchInput = document.getElementById("searchInput");
const books = document.querySelectorAll(".book");

searchInput.addEventListener("input", function () {
    const keyword = searchInput.value.toLowerCase();

    books.forEach(function (book) {
        const title = book.querySelector("h3").textContent.toLowerCase();
        const author = book.querySelector("p").textContent.toLowerCase();

        if (title.includes(keyword) || author.includes(keyword)) {
            book.style.display = "block";
        } else {
            book.style.display = "none";
        }
    });
});