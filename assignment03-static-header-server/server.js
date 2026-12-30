// Assignment 3: Static File & Custom Header Server in Node.js (built-in http module)
const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

const PORT = process.env.PORT || 3000;
const ABOUT_HTML_PATH = path.join(__dirname, 'about.html');

function setCommonHeaders(res) {
  res.setHeader('X-Powered-By', 'Node.js Core HTTP');
  res.setHeader('X-Server-Name', 'FSD-Assignment-3-Server');
  res.setHeader('X-Timestamp', new Date().toISOString());
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = url.pathname;
  const method = req.method;

  setCommonHeaders(res);

  // GET / - Plain text greeting with 200 status code
  if (method === 'GET' && pathname === '/') {
    res.writeHead(200, {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-cache',
      'X-Route-Type': 'plain-text',
    });
    res.end('Welcome to Assignment 3: Static File & Custom Header Server in Node.js!\n');
    return;
  }

  // GET /about - Simple HTML page with custom headers
  if (method === 'GET' && pathname === '/about') {
    fs.readFile(ABOUT_HTML_PATH, 'utf8', (err, html) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('500 Internal Server Error: Unable to load about.html\n');
        return;
      }
      res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'public, max-age=60',
        'X-Route-Type': 'html-file',
      });
      res.end(html);
    });
    return;
  }

  // GET /info - Server & request metadata in JSON
  if (method === 'GET' && pathname === '/info') {
    const metadata = {
      status: 'ok',
      server: {
        name: 'FSD Assignment 3 HTTP Server',
        nodeVersion: process.version,
        platform: os.platform(),
        uptimeSeconds: Number(process.uptime().toFixed(2)),
        port: Number(PORT),
      },
      request: {
        method,
        url: req.url,
        pathname,
        host: req.headers.host || null,
        userAgent: req.headers['user-agent'] || null,
        receivedAt: new Date().toISOString(),
      },
    };

    res.writeHead(200, {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Route-Type': 'json-metadata',
    });
    res.end(JSON.stringify(metadata, null, 2));
    return;
  }

  // ANY /* - 404 Not Found
  res.writeHead(404, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-cache',
    'X-Route-Type': 'error',
  });
  res.end(
    JSON.stringify(
      {
        statusCode: 404,
        error: 'Not Found',
        message: `Cannot ${method} ${pathname}`,
      },
      null,
      2
    )
  );
});

server.listen(PORT, () => {
  console.log(`Assignment 3 HTTP Server listening on http://localhost:${PORT}`);
  console.log('Routes: GET / (text), GET /about (HTML), GET /info (JSON), ANY /* (404)');
});
