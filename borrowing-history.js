const defaultBorrowingRecords = [
    {
        bookId: "2",
        borrowDate: "2026-11-10",
        dueDate: "2026-11-24",
        returnDate: null
    },
    {
        bookId: "5",
        borrowDate: "2026-11-18",
        dueDate: "2026-12-02",
        returnDate: null
    },
    {
        bookId: "17",
        borrowDate: "2026-11-15",
        dueDate: "2026-11-29",
        returnDate: null
    },
    {
        bookId: "23",
        borrowDate: "2026-11-01",
        dueDate: "2026-11-15",
        returnDate: "2026-11-14"
    },
    {
        bookId: "8",
        borrowDate: "2026-10-20",
        dueDate: "2026-11-03",
        returnDate: "2026-11-02"
    },
    {
        bookId: "35",
        borrowDate: "2026-11-12",
        dueDate: "2026-11-26",
        returnDate: null
    }
];

const savedBorrowingRecords = JSON.parse(
    localStorage.getItem("borrowingRecords") || "[]"
);

let borrowingRecords = [...defaultBorrowingRecords];

savedBorrowingRecords.forEach(function(savedRecord) {

    const existingIndex = borrowingRecords.findIndex(function(record) {
        return record.bookId === savedRecord.bookId &&
               record.borrowDate === savedRecord.borrowDate;
    });

    if (existingIndex !== -1) {
        borrowingRecords[existingIndex] = savedRecord;
    } else {
        borrowingRecords.push(savedRecord);
    }
});

localStorage.setItem(
    "borrowingRecords",
    JSON.stringify(borrowingRecords)
);


localStorage.setItem(
    "borrowingRecords",
    JSON.stringify(borrowingRecords)
);


const historyTable = document.querySelector(".history-table tbody");
const historySearch = document.getElementById("history-search");
const statusFilter = document.getElementById("status-filter");




function formatDate(date) {
    if (!date) {
        return "--";
    }

    return new Date(date + "T00:00:00").toLocaleDateString("en-GB");
}




function getBookStatus(record) {

    if (record.returnDate) {
        return "Returned";
    }

    const today = new Date().toISOString().split("T")[0];

    if (record.dueDate < today) {
        return "Overdue";
    }

    return "Borrowed";
}

function calculateFine(record) {

    const endDate = record.returnDate
        ? new Date(record.returnDate + "T00:00:00")
        : new Date();

    const dueDate = new Date(record.dueDate + "T00:00:00");

    const lateDays = Math.max(
        0,
        Math.floor((endDate - dueDate) / (1000 * 60 * 60 * 24))
    );

    return lateDays * 50;
}




function displayHistory(records) {

    historyTable.innerHTML = "";

    if (records.length === 0) {
        historyTable.innerHTML = `
            <tr>
                <td colspan="8" style="text-align:center; padding:25px;">
                    No borrowing records found.
                </td>
            </tr>
        `;
        return;
    }

    records.forEach(function(record) {

        const book = books.find(function(item) {
            return item.id === record.bookId;
        });

        if (!book) {
            return;
        }

        const status = getBookStatus(record);

        const row = document.createElement("tr");
        const fineAmount = calculateFine(record);
        row.innerHTML = `
            <td>${book.title}</td>
            <td>${book.author}</td>
            <td>${formatDate(record.borrowDate)}</td>
            <td>${formatDate(record.dueDate)}</td>
            <td>${formatDate(record.returnDate)}</td>
            <td>${fineAmount} EGP</td>
            <td>
                <span class="history-status ${status.toLowerCase()}">
                    ${status}
                </span>
            </td>
            <td>
                <a href="book_details.html?id=${book.id}"
                   class="view-details">
                    View Details
                </a>
            </td>
        `;

        historyTable.appendChild(row);
    });
}




function updateSummary() {

    let borrowed = 0;
    let returned = 0;
    let overdue = 0;

    borrowingRecords.forEach(function(record) {

        const status = getBookStatus(record);

        if (status === "Borrowed") {
            borrowed++;
        } else if (status === "Returned") {
            returned++;
        } else if (status === "Overdue") {
            overdue++;
        }
    });

    const summaryNumbers =
        document.querySelectorAll(".summary-card h2");

    summaryNumbers[0].textContent = borrowed + overdue;
    summaryNumbers[1].textContent = returned;
    summaryNumbers[2].textContent = overdue;
}




function filterHistory() {

    const searchValue =
        historySearch.value.toLowerCase().trim();

    const selectedStatus = statusFilter.value;

    const filteredRecords = borrowingRecords.filter(function(record) {

        const book = books.find(function(item) {
            return item.id === record.bookId;
        });

        if (!book) {
            return false;
        }

        const matchesSearch =
            book.title.toLowerCase().includes(searchValue) ||
            book.author.toLowerCase().includes(searchValue);

        const matchesStatus =
            selectedStatus === "all" ||
            getBookStatus(record) === selectedStatus;

        return matchesSearch && matchesStatus;
    });

    displayHistory(filteredRecords);
}




historySearch.addEventListener("input", filterHistory);

statusFilter.addEventListener("change", filterHistory);


const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");

menuBtn.addEventListener("click", function() {

    if (window.matchMedia("(max-width: 768px)").matches) {

        sidebar.classList.remove("hide");
        sidebar.classList.toggle("show");

    } else {

        sidebar.classList.toggle("hide");

    }

});






displayHistory(borrowingRecords);
updateSummary();


const headerSearch = document.getElementById("book-search");
const searchResults = document.getElementById("search-results");

if (headerSearch && searchResults) {

    headerSearch.addEventListener("input", function() {

        const value = headerSearch.value.toLowerCase().trim();

        searchResults.innerHTML = "";

        if (value === "") return;

        const matchedBooks = books.filter(function(book) {
            return book.title.toLowerCase().startsWith(value);
        });

        if (matchedBooks.length === 0) {
            searchResults.innerHTML = "<p>No books found</p>";
            return;
        }

        matchedBooks.forEach(function(book) {

            const result = document.createElement("div");

            result.className = "search-result";
            result.textContent = book.title;

            result.addEventListener("click", function() {
                window.location.href =
                    "book_details.html?id=" + book.id;
            });

            searchResults.appendChild(result);

        });

    });

}
