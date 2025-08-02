const http = require('http');
const fs = require('fs');
const path = require('path');
const { respondJson } = require('./utils/respond');
const url = require('url');

const port = 3000;

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const method = req.method;
  const pathname = parsedUrl.pathname;

  if (method === 'GET' && pathname === '/products') {
    const filePath = path.join(__dirname, 'data', 'products.json');
    fs.readFile(filePath, 'utf-8', (err, data) => {
      if (err) {
        respondJson(res, 500, { error: 'Erro ao ler os produtos' });
        return;
      }
      const products = JSON.parse(data);
      respondJson(res, 200, products);
    });
  } else {
    respondJson(res, 404, { error: 'Rota não encontrada' });
  }
});

server.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});