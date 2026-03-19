const library = {
    jss1: {
        maths: [{ title: "New General Mathematics JSS1", id: "ngm-jss1"}],
        english: [{ title: "Effective English JSS1", id: "ee-jss1"}],
        science: [{ title: "Basic Science for JSS1", id: "bs-jss1"}],  
    },
    ss1: {
        biology: [{ title: "Modern Biology SS1", id: "mb-ss1"}],
        physics: [{ title: "New School Physics SS1", id: "nsp-ss1"}],
    },
};

function showBooks() {
    const cls =
document.getElementById("classLevel").value;
    const subject = 
    document.getElementById("subject").value;
    const booksDiv = document.getElementById("books");

    if (!cls || !subject) {
        booksDiv.innerHTML = "";
        return;
    }

    const books = library[cls]?. [subject];

    if (!books) {
        booksDiv.innerHTML = "<p>No books available.</p>";
        return;
    }

    let html = `<h3>Recommended Books</h3><ul>`;

        books.forEach(book => {
            html += `
                <li>
                    <a href="book.html?id=${book.id}">
                        ${book.title}
                    </a>
                </li>
            `;
        }); 
    html +=`</ul>`;
    booksDiv.innerHTML = html;
}

