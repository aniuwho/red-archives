const myLibrary = [];

function Book(title, author, pages, read) {
  this.title = title;
  this.author = author;
  this.id = crypto.randomUUID();
  this.pages = pages;
  this.read = read;
}

function addBookToLibrary(title, author, pages, read) {
  const newBook = new Book(title, author, pages, read);
  myLibrary.push(newBook);

}

function displayBooks() {
  const libraryDiv = document.getElementById("library");

  libraryDiv.innerHTML = "";

  for (const book of myLibrary) {
    const card = document.createElement("div");

    card.textContent =
      `${book.title} by ${book.author}`;

    libraryDiv.appendChild(card);
  }
}

addBookToLibrary(
  titleInput.value,
  authorInput.value,
  pagesInput.value,
  readInput.checked
);