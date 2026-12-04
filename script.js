document.getElementById("menuBtn").onclick = function () {

    var sidebar = document.getElementById("sidebar");

    if (window.innerWidth <= 768) {

        sidebar.classList.toggle("show");

    } else {

        sidebar.classList.toggle("hide");

    }

};

const bookTitle = document.getElementById("book-title");
const bookAuthor = document.getElementById("book-author");
const bookCategory = document.getElementById("book-category");
const bookISBN = document.getElementById("book-isbn");
const bookPublisher = document.getElementById("book-publisher");
const bookYear = document.getElementById("book-year");
const bookPages = document.getElementById("book-pages");
const bookDescription = document.getElementById("book-description");
const bookStatus = document.getElementById("book-status");
const bookCover = document.getElementById("book-cover");
const borrowBtn = document.getElementById("borrow-btn");
const searchInput = document.getElementById("book-search");


const urlParams = new URLSearchParams(window.location.search);
const bookId = urlParams.get("id") || "1";


let selectedBook = books.find(book => book.id === bookId);


function displayBook(book) {

    if (!book) {
        bookTitle.textContent = "Book Not Found";
        return;
    }

    bookTitle.textContent = book.title;
    bookAuthor.textContent = book.author;
    bookCategory.textContent = book.category;

    bookISBN.textContent = book.isbn || "Not available";
    bookPublisher.textContent = book.publisher || "Not available";
    bookYear.textContent = book.year || "Not available";
    bookPages.textContent = book.pages || "Not available";
    bookDescription.textContent = book.description || "No description available.";

    
    bookCover.src = `images/${book.id}.jpg`;
    bookCover.alt = book.title;

    
    updateBookStatus();

}


function updateBookStatus() {

    bookStatus.textContent = selectedBook.availability;

    bookStatus.className = "";

    if (selectedBook.availability === "Available") {
        bookStatus.classList.add("available");
        borrowBtn.disabled = false;
        borrowBtn.textContent = "Borrow this book";
    } else {
        bookStatus.classList.add("borrowed");
        borrowBtn.disabled = true;
        borrowBtn.textContent = "Reserve this book";
    }

}


borrowBtn.addEventListener("click", function () {

    if (selectedBook.availability === "Available") {

        selectedBook.availability = "Borrowed";

        updateBookStatus();

        alert("Book borrowed successfully!");

    }else{
        alert("Your reservation request has been submitted successfully!");
    }

});


const searchResults = document.getElementById("search-results");

if (searchInput && searchResults) {

    searchInput.addEventListener("input", function () {

        const searchValue = searchInput.value.toLowerCase().trim();

        searchResults.innerHTML = "";

        if (searchValue === "") return;

        const matchedBooks = books.filter(book =>
            book.title.toLowerCase().startsWith(searchValue)
        );

        if (matchedBooks.length === 0) {
            searchResults.innerHTML = "<p>No books found</p>";
            return;
        }

        matchedBooks.forEach(book => {
            const result = document.createElement("div");

            result.className = "search-result";
            result.textContent = book.title;

            result.addEventListener("click", function () {
                window.location.href = `book_details.html?id=${book.id}`;
            });

            searchResults.appendChild(result);
        });
    });
}



displayBook(selectedBook);

