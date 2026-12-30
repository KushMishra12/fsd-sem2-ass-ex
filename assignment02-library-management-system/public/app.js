// Assignment 2: Frontend client calling Express REST API (GET, POST, PUT, DELETE)
const bookForm = document.getElementById('bookForm');
const bookIdInput = document.getElementById('bookId');
const titleInput = document.getElementById('title');
const authorInput = document.getElementById('author');
const genreInput = document.getElementById('genre');
const yearInput = document.getElementById('year');
const isbnInput = document.getElementById('isbn');
const statusInput = document.getElementById('status');
const formHeading = document.getElementById('formHeading');
const submitBtn = document.getElementById('submitBtn');
const cancelEditBtn = document.getElementById('cancelEditBtn');
const tableBody = document.getElementById('booksTableBody');
const emptyState = document.getElementById('emptyState');
const searchInput = document.getElementById('searchInput');
const statusFilter = document.getElementById('statusFilter');
const statTotal = document.getElementById('statTotal');
const statAvailable = document.getElementById('statAvailable');
const statIssued = document.getElementById('statIssued');
const toastEl = document.getElementById('toast');

let allBooks = [];
let toastTimer;

function showToast(message, isError = false) {
  clearTimeout(toastTimer);
  toastEl.textContent = message;
  toastEl.className = isError ? 'toast error' : 'toast';
  toastTimer = setTimeout(() => toastEl.classList.add('hidden'), 2800);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (ch) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]
  ));
}

function updateStats() {
  const available = allBooks.filter((b) => b.status === 'Available').length;
  statTotal.textContent = allBooks.length;
  statAvailable.textContent = available;
  statIssued.textContent = allBooks.length - available;
}

function renderBooks() {
  const query = searchInput.value.trim().toLowerCase();
  const status = statusFilter.value;

  const filtered = allBooks.filter((book) => {
    const matchesStatus = status === 'ALL' || book.status === status;
    const matchesQuery =
      !query ||
      book.title.toLowerCase().includes(query) ||
      book.author.toLowerCase().includes(query) ||
      book.genre.toLowerCase().includes(query) ||
      book.isbn.toLowerCase().includes(query);
    return matchesStatus && matchesQuery;
  });

  if (filtered.length === 0) {
    tableBody.innerHTML = '';
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');
  tableBody.innerHTML = filtered
    .map(
      (book) => `
      <tr>
        <td>
          <span class="book-title">${escapeHtml(book.title)}</span>
          <span class="book-isbn">${escapeHtml(book.isbn)}</span>
        </td>
        <td>${escapeHtml(book.author)}</td>
        <td>${escapeHtml(book.genre)}</td>
        <td>${escapeHtml(book.year)}</td>
        <td>
          <span class="badge ${book.status === 'Available' ? 'badge-available' : 'badge-issued'}">
            ${escapeHtml(book.status)}
          </span>
        </td>
        <td class="text-right">
          <div class="actions">
            <button type="button" class="btn btn-sm btn-edit" onclick="startEdit(${book.id})">Edit</button>
            <button type="button" class="btn btn-sm btn-delete" onclick="deleteBook(${book.id})">Delete</button>
          </div>
        </td>
      </tr>`
    )
    .join('');
}

async function fetchBooks() {
  try {
    const res = await fetch('/books');
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || 'Failed to load books');
    allBooks = json.data;
    updateStats();
    renderBooks();
  } catch (err) {
    showToast(err.message, true);
  }
}

function resetForm() {
  bookForm.reset();
  bookIdInput.value = '';
  formHeading.textContent = 'Add New Book';
  submitBtn.textContent = 'Add Book';
  cancelEditBtn.classList.add('hidden');
}

window.startEdit = function startEdit(id) {
  const book = allBooks.find((b) => b.id === id);
  if (!book) return;
  bookIdInput.value = book.id;
  titleInput.value = book.title;
  authorInput.value = book.author;
  genreInput.value = book.genre;
  yearInput.value = book.year;
  isbnInput.value = book.isbn;
  statusInput.value = book.status;
  formHeading.textContent = `Edit Book #${book.id}`;
  submitBtn.textContent = 'Update Book';
  cancelEditBtn.classList.remove('hidden');
  titleInput.focus();
};

window.deleteBook = async function deleteBook(id) {
  try {
    const res = await fetch(`/books/${id}`, { method: 'DELETE' });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || 'Failed to delete book');
    showToast('Book deleted');
    if (Number(bookIdInput.value) === id) resetForm();
    await fetchBooks();
  } catch (err) {
    showToast(err.message, true);
  }
};

bookForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const payload = {
    title: titleInput.value.trim(),
    author: authorInput.value.trim(),
    genre: genreInput.value.trim() || 'General',
    year: yearInput.value ? Number(yearInput.value) : undefined,
    isbn: isbnInput.value.trim() || undefined,
    status: statusInput.value,
  };

  const editId = bookIdInput.value;
  const url = editId ? `/books/${editId}` : '/books';
  const method = editId ? 'PUT' : 'POST';

  try {
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || 'Operation failed');
    showToast(editId ? 'Book updated' : 'Book added');
    resetForm();
    await fetchBooks();
  } catch (err) {
    showToast(err.message, true);
  }
});

cancelEditBtn.addEventListener('click', resetForm);
searchInput.addEventListener('input', renderBooks);
statusFilter.addEventListener('change', renderBooks);

fetchBooks();
