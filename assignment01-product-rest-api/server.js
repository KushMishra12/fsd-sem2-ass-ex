// Assignment 1: Product Management REST API (Node.js + Express.js)
const express = require('express');

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(express.json());

// In-memory product store
let products = [
  { id: 1, name: 'Wireless Mouse', category: 'electronics', price: 799, quantity: 25 },
  { id: 2, name: 'Mechanical Keyboard', category: 'electronics', price: 2499, quantity: 12 },
  { id: 3, name: 'Notebook Set', category: 'stationery', price: 199, quantity: 60 },
  { id: 4, name: 'Stainless Water Bottle', category: 'accessories', price: 499, quantity: 40 },
];
let nextId = 5;

// Health / API overview
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Assignment 1: Product Management REST API',
    endpoints: [
      'GET    /products',
      'GET    /products/category/:category',
      'GET    /products/:id',
      'POST   /products',
      'PUT    /products/:id',
      'DELETE /products/:id',
    ],
  });
});

// GET /products - Display all products
app.get('/products', (req, res) => {
  res.status(200).json({
    count: products.length,
    data: products,
  });
});

// GET /products/category/:category - Filter products by category
// Registered before /products/:id so "category" is not treated as an :id
app.get('/products/category/:category', (req, res) => {
  const category = req.params.category.trim().toLowerCase();
  const matched = products.filter((p) => p.category.toLowerCase() === category);

  if (matched.length === 0) {
    return res.status(404).json({
      error: `No products found in category "${req.params.category}"`,
    });
  }

  return res.status(200).json({
    category: req.params.category,
    count: matched.length,
    data: matched,
  });
});

// GET /products/:id - Display a particular product
app.get('/products/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: `Invalid product ID "${req.params.id}"` });
  }

  const product = products.find((p) => p.id === id);
  if (!product) {
    return res.status(404).json({ error: `Product with ID ${id} not found` });
  }

  return res.status(200).json({ data: product });
});

// POST /products - Add a new product
app.post('/products', (req, res) => {
  const { name, category, price, quantity } = req.body;

  if (!name || !category || price === undefined || quantity === undefined) {
    return res.status(400).json({
      error: 'Fields "name", "category", "price", and "quantity" are required',
    });
  }

  if (typeof price !== 'number' || price < 0) {
    return res.status(400).json({ error: 'Field "price" must be a non-negative number' });
  }

  if (!Number.isInteger(quantity) || quantity < 0) {
    return res.status(400).json({ error: 'Field "quantity" must be a non-negative integer' });
  }

  const newProduct = {
    id: nextId++,
    name: String(name).trim(),
    category: String(category).trim().toLowerCase(),
    price,
    quantity,
  };

  products.push(newProduct);
  return res.status(201).json({
    message: 'Product added successfully',
    data: newProduct,
  });
});

// PUT /products/:id - Update an existing product
app.put('/products/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: `Invalid product ID "${req.params.id}"` });
  }

  const index = products.findIndex((p) => p.id === id);
  if (index === -1) {
    return res.status(404).json({ error: `Product with ID ${id} not found` });
  }

  const { name, category, price, quantity } = req.body;
  if (price !== undefined && (typeof price !== 'number' || price < 0)) {
    return res.status(400).json({ error: 'Field "price" must be a non-negative number' });
  }
  if (quantity !== undefined && (!Number.isInteger(quantity) || quantity < 0)) {
    return res.status(400).json({ error: 'Field "quantity" must be a non-negative integer' });
  }

  products[index] = {
    ...products[index],
    name: name !== undefined ? String(name).trim() : products[index].name,
    category: category !== undefined ? String(category).trim().toLowerCase() : products[index].category,
    price: price !== undefined ? price : products[index].price,
    quantity: quantity !== undefined ? quantity : products[index].quantity,
  };

  return res.status(200).json({
    message: 'Product updated successfully',
    data: products[index],
  });
});

// DELETE /products/:id - Delete a product
app.delete('/products/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: `Invalid product ID "${req.params.id}"` });
  }

  const index = products.findIndex((p) => p.id === id);
  if (index === -1) {
    return res.status(404).json({ error: `Product with ID ${id} not found` });
  }

  const [deleted] = products.splice(index, 1);
  return res.status(200).json({
    message: 'Product deleted successfully',
    data: deleted,
  });
});

// 404 fallback
app.use((req, res) => {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.originalUrl}` });
});

app.listen(PORT, () => {
  console.log(`Assignment 1 Product REST API running at http://localhost:${PORT}`);
});
