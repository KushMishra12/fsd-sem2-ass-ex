// Experiment 3: Basic HTTP server using http.createServer()
// Responds with "Hello World" and returns custom headers + status code
const http = require('http');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  const headers = {
    'Content-Type': 'text/plain; charset=utf-8',
    'X-Powered-By': 'Node.js HTTP Module',
    'X-Experiment': 'Experiment-3',
    'X-Request-Url': req.url,
    'Cache-Control': 'no-cache',
  };

  res.writeHead(200, headers);
  res.end('Hello World\n');
});

server.listen(PORT, () => {
  console.log(`Experiment 3 HTTP server running at http://localhost:${PORT}`);
});
