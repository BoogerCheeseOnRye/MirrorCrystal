// Static server for the IT³ mirror crystal page.
// Serves index.html at / and adds gzip for text assets.
const http = require('http');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const ROOT = __dirname;
const PORT = Number(process.env.PORT) || 3000;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

http.createServer((req, res) => {
  let urlPath;
  try { urlPath = decodeURIComponent(new URL(req.url, 'http://x').pathname); }
  catch { urlPath = req.url; }
  if (urlPath === '/') urlPath = '/index.html';

  const file = path.join(ROOT, urlPath.replace(/^\/+/, ''));
  if (!file.startsWith(ROOT)) { res.writeHead(403); res.end('forbidden'); return; }

  fs.readFile(file, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('404 ' + urlPath);
      return;
    }
    const ext = path.extname(file).toLowerCase();
    const type = MIME[ext] || 'application/octet-stream';
    const compressible = /^(text\/|application\/(json|javascript|xml)|image\/svg\+xml)/.test(type);
    const wantsGzip = compressible && data.length > 512 && /\bgzip\b/.test(req.headers['accept-encoding'] || '');
    const headers = {
      'Content-Type': type,
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      ...(compressible ? { 'Vary': 'Accept-Encoding' } : {}),
    };
    if (wantsGzip) {
      zlib.gzip(data, { level: 6 }, (zerr, zdata) => {
        if (zerr) { res.writeHead(200, { ...headers, 'Content-Length': data.length }); res.end(data); return; }
        res.writeHead(200, { ...headers, 'Content-Encoding': 'gzip', 'Content-Length': zdata.length });
        res.end(zdata);
      });
      return;
    }
    res.writeHead(200, { ...headers, 'Content-Length': data.length });
    res.end(data);
  });
}).listen(PORT, '0.0.0.0', () => {
  console.log('IT3 serving http://localhost:' + PORT + ' (root ' + ROOT + ')');
});
