const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');

const BASE_DIR = __dirname;

// Automatically load local .env file if present
const envPath = path.join(BASE_DIR, '.env');
if (fs.existsSync(envPath)) {
  try {
    const envLines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
    for (const line of envLines) {
      const trimmed = line.trim();
      if (trimmed && !trimmed.startsWith('#')) {
        const eqIdx = trimmed.indexOf('=');
        if (eqIdx > 0) {
          const k = trimmed.slice(0, eqIdx).trim();
          let v = trimmed.slice(eqIdx + 1).trim();
          if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
            v = v.slice(1, -1);
          }
          if (!process.env[k]) {
            process.env[k] = v;
          }
        }
      }
    }
  } catch (e) {
    console.warn('Could not parse .env file:', e.message);
  }
}

const PORT = process.env.PORT || 3000;

const MIME_TYPES = {
  '.html': 'text/html; charset=UTF-8',
  '.css': 'text/css; charset=UTF-8',
  '.js': 'application/javascript; charset=UTF-8',
  '.json': 'application/json; charset=UTF-8',
  '.pdf': 'application/pdf',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.eot': 'application/vnd.ms-fontobject'
};

const server = http.createServer((req, res) => {
  let reqUrl = decodeURI(req.url.split('?')[0]);

  // Secure Backend Proxy for Groq AI (Keeps GROQ_API_KEY safe and unexposed)
  if (reqUrl === '/api/rox-chat' || reqUrl === '/api/chat') {
    if (req.method === 'OPTIONS') {
      res.writeHead(200, {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type'
      });
      return res.end();
    }

    if (req.method !== 'POST') {
      res.writeHead(405, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ error: 'Method Not Allowed' }));
    }

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      res.writeHead(503, { 
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      });
      return res.end(JSON.stringify({ 
        error: 'GROQ_API_KEY is not configured on the server environment. Please set GROQ_API_KEY in .env file.' 
      }));
    }

    let requestBody = '';
    req.on('data', chunk => { requestBody += chunk; });
    req.on('end', () => {
      try {
        const clientData = JSON.parse(requestBody || '{}');
        const payload = JSON.stringify({
          model: clientData.model || 'openai/gpt-oss-120b',
          messages: clientData.messages || [],
          temperature: typeof clientData.temperature === 'number' ? clientData.temperature : 0.6,
          max_tokens: typeof clientData.max_tokens === 'number' ? clientData.max_tokens : 1024
        });

        const options = {
          hostname: 'api.groq.com',
          port: 443,
          path: '/openai/v1/chat/completions',
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`,
            'Content-Length': Buffer.byteLength(payload)
          }
        };

        const groqReq = https.request(options, (groqRes) => {
          let groqData = '';
          groqRes.on('data', chunk => { groqData += chunk; });
          groqRes.on('end', () => {
            res.writeHead(groqRes.statusCode || 200, {
              'Content-Type': 'application/json; charset=UTF-8',
              'Access-Control-Allow-Origin': '*',
              'Cache-Control': 'no-cache'
            });
            res.end(groqData);
          });
        });

        groqReq.on('error', (err) => {
          console.error('Groq proxy request error:', err);
          res.writeHead(502, { 
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*'
          });
          res.end(JSON.stringify({ error: 'Failed to communicate with Groq AI API.' }));
        });

        groqReq.write(payload);
        groqReq.end();
      } catch (err) {
        res.writeHead(400, { 
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*'
        });
        res.end(JSON.stringify({ error: 'Invalid JSON request payload.' }));
      }
    });
    return;
  }

  // Special direct download endpoint for PDF
  if (reqUrl === '/download-pdf' || reqUrl === '/download') {
    const pdfFile = path.join(BASE_DIR, 'E-Zone_Products_Price_List.pdf');
    if (fs.existsSync(pdfFile)) {
      const stat = fs.statSync(pdfFile);
      res.writeHead(200, {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="E-Zone_Products_Price_List.pdf"',
        'Content-Length': stat.size
      });
      const readStream = fs.createReadStream(pdfFile);
      return readStream.pipe(res);
    }
  }

  // Dedicated download endpoint for Aroma Plus New Products PDF
  if (reqUrl === '/download-aroma-pdf' || reqUrl === '/aroma-pdf') {
    let pdfFile = path.join(BASE_DIR, 'Aroma_Plus_New_Products_Catalogue.pdf');
    const freshPdf = path.join(BASE_DIR, 'Aroma_Plus_New_Products_Catalogue.fresh.pdf');
    if (fs.existsSync(freshPdf) && (!fs.existsSync(pdfFile) || fs.statSync(freshPdf).mtimeMs > fs.statSync(pdfFile).mtimeMs)) {
      pdfFile = freshPdf;
    }
    if (fs.existsSync(pdfFile)) {
      const stat = fs.statSync(pdfFile);
      res.writeHead(200, {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="Aroma_Plus_New_Products_Catalogue.pdf"',
        'Content-Length': stat.size
      });
      const readStream = fs.createReadStream(pdfFile);
      return readStream.pipe(res);
    }
  }

  // Dedicated download endpoint for Artica New Products Only PDF (Page 01)
  if (reqUrl === '/download-artica-pdf' || reqUrl === '/artica-pdf') {
    let pdfFile = path.join(BASE_DIR, 'Aroma_Plus_Artica_New_Products.pdf');
    const freshPdf = path.join(BASE_DIR, 'Aroma_Plus_Artica_New_Products.fresh.pdf');
    if (fs.existsSync(freshPdf) && (!fs.existsSync(pdfFile) || fs.statSync(freshPdf).mtimeMs > fs.statSync(pdfFile).mtimeMs)) {
      pdfFile = freshPdf;
    }
    if (fs.existsSync(pdfFile)) {
      const stat = fs.statSync(pdfFile);
      res.writeHead(200, {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="Aroma_Plus_Artica_New_Products.pdf"',
        'Content-Length': stat.size
      });
      const readStream = fs.createReadStream(pdfFile);
      return readStream.pipe(res);
    }
  }

  if (reqUrl === '/' || reqUrl === '') {
    reqUrl = '/index.html';
  } else if (reqUrl === '/product') {
    reqUrl = '/product.html';
  } else if (reqUrl === '/wishlist') {
    reqUrl = '/wishlist.html';
  } else if (reqUrl === '/cart') {
    reqUrl = '/cart.html';
  } else if (reqUrl === '/checkout') {
    reqUrl = '/checkout.html';
  } else if (reqUrl === '/login' || reqUrl === '/signin') {
    reqUrl = '/login.html';
  }

  let filePath = path.join(BASE_DIR, reqUrl);

  // Security check: prevent directory traversal
  if (!filePath.startsWith(BASE_DIR)) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    return res.end('403 Forbidden');
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      // Check if it's a directory with index.html
      if (stats && stats.isDirectory()) {
        filePath = path.join(filePath, 'index.html');
      } else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        return res.end('404 Not Found');
      }
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    fs.readFile(filePath, (readErr, content) => {
      if (readErr) {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        return res.end('500 Internal Server Error');
      }

      res.writeHead(200, {
        'Content-Type': contentType,
        'Cache-Control': 'no-cache'
      });
      res.end(content);
    });
  });
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
  console.log(`Local network URL: http://127.0.0.1:${PORT}/`);
});
