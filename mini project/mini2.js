// 🟩 Constructor Function for Book
function Book(title, author, year) {
  this.title = title;
  this.author = author;
  this.year = year;
}

// 🟩 Array to store all books
const books = [];

// 🟩 Function to add a new book
function addBook(title, author, year) {
  const newBook = new Book(title, author, year);
  books.push(newBook);
  console.log(`✅ Added: "${title}" by ${author} (${year})`);
  displayBooks();
}

// 🟩 Function to display all books in a nice table
function displayBooks(filteredList = books) {
  console.clear();
  console.log("=== 📚 Book Catalog ===");
  if (filteredList.length === 0) {
    console.log("No books found.");
  } else {
    console.table(filteredList.map((b, i) => ({
      No: i + 1,
      Title: b.title,
      Author: b.author,
      Year: b.year
    })));
  }
}

// 🟩 Function to search books by title (case-insensitive)
function searchBooks(keyword) {
  const result = books.filter(b =>
    b.title.toLowerCase().includes(keyword.toLowerCase())
  );
  console.log(`🔍 Search results for "${keyword}":`);
  displayBooks(result);
}

// 🟩 Sample Data
addBook("The Great Gatsby", "F. Scott Fitzgerald", 1925);
addBook("To Kill a Mockingbird", "Harper Lee", 1960);
addBook("1984", "George Orwell", 1949);
addBook("Moby Dick", "Herman Melville", 1851);

// 🟩 Example Usage
// Search for a book by title
searchBooks("great");

// Add a new book
addBook("The Catcher in the Rye", "J.D. Salinger", 1951);

// Display all books again
displayBooks();
