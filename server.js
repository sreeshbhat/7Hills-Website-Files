import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import sendEmailHandler from './api/send-email.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;
const distPath = path.join(__dirname, 'dist');
const indexHtmlPath = path.join(distPath, 'index.html');

// Parse incoming JSON and form bodies
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));

// API Routes
app.all('/api/send-email', sendEmailHandler);

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: '7hills-wall-texture',
    timestamp: new Date().toISOString()
  });
});

// Return 404 JSON for unknown /api/* routes instead of falling through to SPA HTML
app.use('/api', (_req, res) => {
  res.status(404).json({ success: false, error: 'API endpoint not found.' });
});

// Serve built Vite frontend static assets
app.use(express.static(distPath));

// SPA fallback for React Router routes (/, /about, /products, /product/:id, /admin, etc.)
app.use((req, res, next) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return next();
  }

  if (!fs.existsSync(indexHtmlPath)) {
    return res.status(503).send('Frontend build not found. Run "npm run build" before starting the server.');
  }

  return res.sendFile(indexHtmlPath);
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`7Hills Wall Texture server running on port ${PORT}`);
});
