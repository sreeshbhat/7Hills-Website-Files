import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';

const require = createRequire(import.meta.url);
const cmsHandler = require('./api/cms.js');
const uploadHandler = require('./api/upload.js');

function attachExpressResponseHelpers(res) {
  res.status = (code) => {
    res.statusCode = code;
    return res;
  };
  res.json = (data) => {
    if (!res.headersSent) {
      res.setHeader('Content-Type', 'application/json');
    }
    res.end(JSON.stringify(data));
    return res;
  };
  return res;
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let bodyStr = '';
    req.on('data', (chunk) => { bodyStr += chunk; });
    req.on('end', () => {
      try {
        resolve(bodyStr ? JSON.parse(bodyStr) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [
      react(),
      {
        name: 'local-api-dev-middleware',
        configureServer(server) {
          server.middlewares.use(async (req, res, next) => {
            const urlPath = (req.url || '').split('?')[0];

            // Serve uploaded images in dev mode
            if (urlPath.startsWith('/uploads/')) {
              const filePath = path.join(process.cwd(), 'uploads', path.basename(urlPath));
              if (fs.existsSync(filePath)) {
                const ext = path.extname(filePath).toLowerCase();
                const mimeMap = {
                  '.jpg': 'image/jpeg',
                  '.jpeg': 'image/jpeg',
                  '.png': 'image/png',
                  '.webp': 'image/webp',
                  '.gif': 'image/gif',
                  '.svg': 'image/svg+xml'
                };
                res.writeHead(200, { 'Content-Type': mimeMap[ext] || 'application/octet-stream' });
                return fs.createReadStream(filePath).pipe(res);
              }
              res.statusCode = 404;
              return res.end('Not found');
            }

            if (urlPath === '/api/cms' || urlPath === '/api/upload') {
              try {
                attachExpressResponseHelpers(res);
                const queryString = (req.url || '').split('?')[1] || '';
                req.query = Object.fromEntries(new URLSearchParams(queryString));
                if (req.method === 'POST' || req.method === 'DELETE' || req.method === 'PUT') {
                  req.body = await readJsonBody(req);
                }
                if (urlPath === '/api/cms') return await cmsHandler(req, res);
                if (urlPath === '/api/upload') return await uploadHandler(req, res);
              } catch (err) {
                res.writeHead(500, { 'Content-Type': 'application/json' });
                return res.end(JSON.stringify({ success: false, error: err.message }));
              }
            }

            if (urlPath === '/api/send-email' && req.method === 'POST') {
              try {
                const body = await readJsonBody(req);
                const apiKey = env.RESEND_API_KEY || process.env.RESEND_API_KEY;
                const recipient = env.RESEND_TO_EMAIL || '7hillswalltexture@gmail.com';
                const sender = env.RESEND_FROM_EMAIL || '7 Hills Wall Texture <noreply@7hillswalltexture.com>';

                if (!apiKey || apiKey === 're_your_api_key_here') {
                  res.writeHead(200, { 'Content-Type': 'application/json' });
                  return res.end(JSON.stringify({
                    success: true,
                    mocked: true,
                    message: 'Lead simulated in local dev mode. Set RESEND_API_KEY to send live emails.',
                    lead: body
                  }));
                }

                const response = await fetch('https://api.resend.com/emails', {
                  method: 'POST',
                  headers: {
                    'Authorization': `Bearer ${apiKey.trim()}`,
                    'Content-Type': 'application/json'
                  },
                  body: JSON.stringify({
                    from: sender,
                    to: [recipient],
                    reply_to: body.email || undefined,
                    subject: `New Lead: ${body.name} (${body.phone}) - 7Hills Wall Texture`,
                    html: `<h2>New Lead Received</h2><p><strong>Name:</strong> ${body.name}</p><p><strong>Phone:</strong> ${body.phone}</p><p><strong>Email:</strong> ${body.email}</p><p><strong>Message:</strong> ${body.message}</p>`
                  })
                });

                const data = await response.json();
                res.writeHead(response.status, { 'Content-Type': 'application/json' });
                return res.end(JSON.stringify(data));
              } catch (err) {
                res.writeHead(500, { 'Content-Type': 'application/json' });
                return res.end(JSON.stringify({ success: false, error: err.message }));
              }
            }

            return next();
          });
        }
      }
    ],
    server: {
      port: 3000,
      open: true
    }
  };
});
