const API = "http://localhost:5000/books";

// Add Book
async function addBook() {
  const book = {
    title: title.value,
    author: author.value,
    category: category.value,
    publishedYear: Number(year.value),
    availableCopies: Number(copies.value)
  };

  const res = await fetch(`${API}/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(book)
  });

  const data = await res.json();
  alert("Book Added");
  getAllBooks();
}

// Get All Books
async function getAllBooks() {
  const res = await fetch(API);
  const data = await res.json();
  displayBooks(data);
}

// Get By Category
async function getByCategory() {
  const cat = catFilter.value;
  const res = await fetch(`${API}/category/${cat}`);
  const data = await res.json();
  displayBooks(data);
}

// After 2015
async function getAfter2015() {
  const res = await fetch(`${API}/after/2015`);
  const data = await res.json();
  displayBooks(data);
}

// Display
function displayBooks(books) {
  const div = document.getElementById("books");
  div.innerHTML = "";

  books.forEach(b => {
    div.innerHTML += `
      <div class="book">
        <b>${b.title}</b> - ${b.author}<br>
        Category: ${b.category} | Year: ${b.publishedYear} | Copies: ${b.availableCopies}
      </div>
    `;
  });
}
