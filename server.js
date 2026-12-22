try {
  require('dotenv').config();
} catch (_) {
  // Ignore if .env is not present and environment variables are injected by host
}

const express = require('express');
const fs = require('fs');
const path = require('path');
const sendEmailHandler = require('./api/send-email.js');
const cmsHandler = require('./api/cms.js');
const uploadHandler = require('./api/upload.js');

process.on('uncaughtException', (err) => {
  console.error('[7Hills Server] Uncaught Exception:', err);
});

process.on('unhandledRejection', (reason) => {
  console.error('[7Hills Server] Unhandled Rejection:', reason);
});

const app = express();
const PORT = process.env.PORT || 3000;
const distPath = path.join(__dirname, 'dist');
const uploadsPath = path.join(__dirname, 'uploads');
const indexHtmlPath = path.join(distPath, 'index.html');

// Parse incoming JSON and form bodies (20mb limit for image uploads)
app.use(express.json({ limit: '20mb' }));
app.use(express.urlencoded({ extended: true, limit: '20mb' }));

// API Routes
app.all('/api/send-email', sendEmailHandler);
app.all('/api/cms', cmsHandler);
app.all('/api/upload', uploadHandler);

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: '7hills-wall-texture',
    nodeVersion: process.version,
    timestamp: new Date().toISOString()
  });
});

// Return 404 JSON for unknown /api/* routes instead of falling through to SPA HTML
app.use('/api', (_req, res) => {
  res.status(404).json({ success: false, error: 'API endpoint not found.' });
});

// Serve user-uploaded CMS images and built Vite frontend static assets
app.use('/uploads', express.static(uploadsPath));
app.use(express.static(distPath));

// SPA fallback for React Router routes (/, /about, /products, /product/:id, /admin, etc.)
app.get('*', (_req, res) => {
  if (!fs.existsSync(indexHtmlPath)) {
    return res.status(503).send('Frontend build not found. Run "npm run build" before starting the server.');
  }

  return res.sendFile(indexHtmlPath);
});

app.listen(PORT, () => {
  console.log(`7Hills Wall Texture server running on port ${PORT}`);
});

module.exports = app;
