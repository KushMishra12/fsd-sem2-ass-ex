// Experiment 6: Express.js server that serves separate HTML files using the fs module
const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3006;

function serveHtmlFile(res, fileName, statusCode = 200) {
  const filePath = path.join(__dirname, 'views', fileName);
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      res.status(500).type('text/plain').send('Error loading HTML file');
      return;
    }
    res.status(statusCode).type('text/html; charset=utf-8').send(data);
  });
}

app.get('/', (req, res) => serveHtmlFile(res, 'home.html'));
app.get('/about', (req, res) => serveHtmlFile(res, 'about.html'));
app.get('/contact', (req, res) => serveHtmlFile(res, 'contact.html'));

app.use((req, res) => {
  res
    .status(404)
    .type('text/html; charset=utf-8')
    .send('<h1>404 - Page Not Found</h1><p><a href="/">Go back Home</a></p>');
});

app.listen(PORT, () => {
  console.log(`Experiment 6 Express HTML server running at http://localhost:${PORT}`);
});
