// Switch sections
function showSection(id) {
  document.querySelectorAll("section").forEach(sec => sec.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  loadTables();
}

// BOOKS
let books = JSON.parse(localStorage.getItem("books")) || [];
let members = JSON.parse(localStorage.getItem("members")) || [];
let borrowed = JSON.parse(localStorage.getItem("borrowed")) || [];

function addBook() {
  const id = document.getElementById("bookId").value.trim();
  const title = document.getElementById("bookTitle").value.trim();
  const author = document.getElementById("bookAuthor").value.trim();

  if (!id || !title || !author) return alert("Please fill all fields!");
  books.push({ id, title, author });
  localStorage.setItem("books", JSON.stringify(books));
  loadBooks();
  clearInputs(["bookId", "bookTitle", "bookAuthor"]);
}

function deleteBook(index) {
  books.splice(index, 1);
  localStorage.setItem("books", JSON.stringify(books));
  loadBooks();
}

function loadBooks() {
  const tbody = document.querySelector("#bookTable tbody");
  tbody.innerHTML = "";
  books.forEach((b, i) => {
    tbody.innerHTML += `
      <tr>
        <td>${b.id}</td>
        <td>${b.title}</td>
        <td>${b.author}</td>
        <td><button onclick="deleteBook(${i})">Delete</button></td>
      </tr>`;
  });
}

function searchBooks() {
  const keyword = document.getElementById("bookSearch").value.toLowerCase();
  const rows = document.querySelectorAll("#bookTable tbody tr");
  rows.forEach(row => {
    const text = row.innerText.toLowerCase();
    row.style.display = text.includes(keyword) ? "" : "none";
  });
}

// MEMBERS
function addMember() {
  const id = document.getElementById("memberId").value.trim();
  const name = document.getElementById("memberName").value.trim();

  if (!id || !name) return alert("Please fill all fields!");
  members.push({ id, name });
  localStorage.setItem("members", JSON.stringify(members));
  loadMembers();
  clearInputs(["memberId", "memberName"]);
}

function deleteMember(index) {
  members.splice(index, 1);
  localStorage.setItem("members", JSON.stringify(members));
  loadMembers();
}

function loadMembers() {
  const tbody = document.querySelector("#memberTable tbody");
  tbody.innerHTML = "";
  members.forEach((m, i) => {
    tbody.innerHTML += `
      <tr>
        <td>${m.id}</td>
        <td>${m.name}</td>
        <td><button onclick="deleteMember(${i})">Delete</button></td>
      </tr>`;
  });
}

// BORROW / RETURN
function borrowBook() {
  const bookId = document.getElementById("borrowBookId").value.trim();
  const memberId = document.getElementById("borrowMemberId").value.trim();

  if (!bookId || !memberId) return alert("Enter both Book ID and Member ID");

  const bookExists = books.some(b => b.id === bookId);
  const memberExists = members.some(m => m.id === memberId);

  if (!bookExists || !memberExists) return alert("Invalid Book or Member ID!");

  const alreadyBorrowed = borrowed.some(b => b.bookId === bookId);
  if (alreadyBorrowed) return alert("Book already borrowed!");

  borrowed.push({ bookId, memberId, status: "Borrowed" });
  localStorage.setItem("borrowed", JSON.stringify(borrowed));
  loadBorrowed();
  clearInputs(["borrowBookId", "borrowMemberId"]);
}

function returnBook() {
  const bookId = document.getElementById("borrowBookId").value.trim();
  const entry = borrowed.find(b => b.bookId === bookId);
  if (!entry) return alert("Book not found in borrowed list!");
  entry.status = "Returned";
  localStorage.setItem("borrowed", JSON.stringify(borrowed));
  loadBorrowed();
}

function loadBorrowed() {
  const tbody = document.querySelector("#borrowTable tbody");
  tbody.innerHTML = "";
  borrowed.forEach(b => {
    tbody.innerHTML += `
      <tr>
        <td>${b.bookId}</td>
        <td>${b.memberId}</td>
        <td>${b.status}</td>
      </tr>`;
  });
}

// Helpers
function clearInputs(ids) {
  ids.forEach(id => document.getElementById(id).value = "");
}

function loadTables() {
  loadBooks();
  loadMembers();
  loadBorrowed();
}

// Load initially
loadTables();
