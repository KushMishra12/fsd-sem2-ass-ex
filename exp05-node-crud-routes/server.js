// Experiment 5: Create routes that handle GET, POST, PUT, DELETE in Node.js (core http module)
const http = require('http');

const PORT = process.env.PORT || 3005;

// In-memory store
let items = [
  { id: 1, name: 'Node.js Basics', completed: true },
  { id: 2, name: 'HTTP CRUD Routes', completed: false },
];
let nextId = 3;

function sendJSON(res, statusCode, payload) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(payload, null, 2));
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 1e6) {
        req.destroy();
        reject(new Error('Request body too large'));
      }
    });
    req.on('end', () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('Invalid JSON payload'));
      }
    });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = url.pathname;
  const method = req.method;

  try {
    // Health / root route
    if (pathname === '/' && method === 'GET') {
      return sendJSON(res, 200, {
        message: 'Experiment 5: Node.js HTTP CRUD Routes',
        routes: [
          'GET    /items',
          'GET    /items/:id',
          'POST   /items',
          'PUT    /items/:id',
          'DELETE /items/:id',
        ],
      });
    }

    // GET /items - list all items
    if (pathname === '/items' && method === 'GET') {
      return sendJSON(res, 200, { count: items.length, data: items });
    }

    // POST /items - create a new item
    if (pathname === '/items' && method === 'POST') {
      const body = await parseBody(req);
      if (!body.name) {
        return sendJSON(res, 400, { error: 'Field "name" is required' });
      }
      const newItem = {
        id: nextId++,
        name: String(body.name),
        completed: Boolean(body.completed),
      };
      items.push(newItem);
      return sendJSON(res, 201, { message: 'Item created', data: newItem });
    }

    // Match /items/:id
    const match = pathname.match(/^\/items\/(\d+)$/);
    if (match) {
      const id = Number(match[1]);
      const index = items.findIndex((item) => item.id === id);

      if (method === 'GET') {
        if (index === -1) return sendJSON(res, 404, { error: 'Item not found' });
        return sendJSON(res, 200, { data: items[index] });
      }

      if (method === 'PUT') {
        if (index === -1) return sendJSON(res, 404, { error: 'Item not found' });
        const body = await parseBody(req);
        items[index] = {
          ...items[index],
          name: body.name !== undefined ? String(body.name) : items[index].name,
          completed: body.completed !== undefined ? Boolean(body.completed) : items[index].completed,
        };
        return sendJSON(res, 200, { message: 'Item updated', data: items[index] });
      }

      if (method === 'DELETE') {
        if (index === -1) return sendJSON(res, 404, { error: 'Item not found' });
        const [deleted] = items.splice(index, 1);
        return sendJSON(res, 200, { message: 'Item deleted', data: deleted });
      }

      return sendJSON(res, 405, { error: `Method ${method} not allowed` });
    }

    return sendJSON(res, 404, { error: 'Route not found' });
  } catch (err) {
    return sendJSON(res, 400, { error: err.message });
  }
});

server.listen(PORT, () => {
  console.log(`Experiment 5 Node.js CRUD server running at http://localhost:${PORT}`);
});
