// Assignment 2: Library Management System Backend (Node.js + Express.js)
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5002;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// In-memory book records
let books = [
  {
    id: 1,
    title: 'Clean Code',
    author: 'Robert C. Martin',
    genre: 'Programming',
    year: 2008,
    isbn: '978-0132350884',
    status: 'Available',
  },
  {
    id: 2,
    title: 'Eloquent JavaScript',
    author: 'Marijn Haverbeke',
    genre: 'Web Development',
    year: 2018,
    isbn: '978-1593279509',
    status: 'Issued',
  },
  {
    id: 3,
    title: 'Design Patterns',
    author: 'Erich Gamma et al.',
    genre: 'Software Engineering',
    year: 1994,
    isbn: '978-0201633610',
    status: 'Available',
  },
];
let nextId = 4;

// GET /books - Display all books
app.get('/books', (req, res) => {
  res.status(200).json({ count: books.length, data: books });
});

// POST /books - Add a new book
app.post('/books', (req, res) => {
  const { title, author, genre, year, isbn, status } = req.body;

  if (!title || !author) {
    return res.status(400).json({ error: 'Book "title" and "author" are required' });
  }

  const parsedYear = year ? Number(year) : new Date().getFullYear();
  if (!Number.isInteger(parsedYear) || parsedYear < 1000 || parsedYear > 2100) {
    return res.status(400).json({ error: 'Please provide a valid publication year' });
  }

  const newBook = {
    id: nextId++,
    title: String(title).trim(),
    author: String(author).trim(),
    genre: genre ? String(genre).trim() : 'General',
    year: parsedYear,
    isbn: isbn ? String(isbn).trim() : `ISBN-${1000 + nextId}`,
    status: status === 'Issued' ? 'Issued' : 'Available',
  };

  books.push(newBook);
  return res.status(201).json({ message: 'Book added successfully', data: newBook });
});

// PUT /books/:id - Update book details
app.put('/books/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = books.findIndex((b) => b.id === id);

  if (index === -1) {
    return res.status(404).json({ error: `Book with ID ${id} not found` });
  }

  const { title, author, genre, year, isbn, status } = req.body;
  if (year !== undefined) {
    const parsedYear = Number(year);
    if (!Number.isInteger(parsedYear) || parsedYear < 1000 || parsedYear > 2100) {
      return res.status(400).json({ error: 'Please provide a valid publication year' });
    }
  }

  books[index] = {
    ...books[index],
    title: title !== undefined ? String(title).trim() : books[index].title,
    author: author !== undefined ? String(author).trim() : books[index].author,
    genre: genre !== undefined ? String(genre).trim() : books[index].genre,
    year: year !== undefined ? Number(year) : books[index].year,
    isbn: isbn !== undefined ? String(isbn).trim() : books[index].isbn,
    status:
      status !== undefined ? (status === 'Issued' ? 'Issued' : 'Available') : books[index].status,
  };

  return res.status(200).json({ message: 'Book updated successfully', data: books[index] });
});

// DELETE /books/:id - Delete a book
app.delete('/books/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = books.findIndex((b) => b.id === id);

  if (index === -1) {
    return res.status(404).json({ error: `Book with ID ${id} not found` });
  }

  const [deleted] = books.splice(index, 1);
  return res.status(200).json({ message: 'Book deleted successfully', data: deleted });
});

app.listen(PORT, () => {
  console.log(`Assignment 2 Library Management System running at http://localhost:${PORT}`);
});
