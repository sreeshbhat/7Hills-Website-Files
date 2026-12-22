const fs = require('fs');
const path = require('path');

const uploadsDir = path.join(__dirname, '..', 'uploads');

function ensureUploadsDir() {
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }
}

const MIME_EXT_MAP = {
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif',
  'image/svg+xml': 'svg'
};

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method === 'POST') {
    try {
      const { name = 'image', dataUrl } = req.body || {};
      if (!dataUrl || typeof dataUrl !== 'string') {
        return res.status(400).json({ success: false, error: 'Missing image dataUrl.' });
      }

      const match = dataUrl.match(/^data:(image\/[a-zA-Z0-9+.-]+);base64,(.+)$/);
      if (!match) {
        return res.status(400).json({ success: false, error: 'Unsupported image format. Upload JPG, PNG, WebP, GIF, or SVG.' });
      }

      const mimeType = match[1].toLowerCase();
      const ext = MIME_EXT_MAP[mimeType];
      if (!ext) {
        return res.status(400).json({ success: false, error: `Unsupported image type: ${mimeType}` });
      }

      const buffer = Buffer.from(match[2], 'base64');
      if (buffer.length > 10 * 1024 * 1024) {
        return res.status(413).json({ success: false, error: 'Image size exceeds 10MB limit.' });
      }

      ensureUploadsDir();

      const rawBase = path.basename(String(name), path.extname(String(name)));
      const safeBase = rawBase.replace(/[^a-zA-Z0-9_-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 48) || 'image';
      const filename = `${Date.now()}-${safeBase}.${ext}`;
      const targetPath = path.join(uploadsDir, filename);

      fs.writeFileSync(targetPath, buffer);

      return res.status(200).json({
        success: true,
        url: `/uploads/${filename}`,
        name: String(name),
        size: buffer.length
      });
    } catch (err) {
      console.error('[7Hills Upload] Error saving image:', err);
      return res.status(500).json({ success: false, error: err.message || 'Image upload failed.' });
    }
  }

  if (req.method === 'DELETE') {
    try {
      const targetUrl = (req.body && req.body.url) || (req.query && req.query.url) || '';
      if (!targetUrl.startsWith('/uploads/')) {
        return res.status(200).json({ success: true, skipped: true });
      }

      const safeFilename = path.basename(targetUrl);
      const filePath = path.join(uploadsDir, safeFilename);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }

      return res.status(200).json({ success: true });
    } catch (err) {
      console.error('[7Hills Upload] Error deleting image:', err);
      return res.status(500).json({ success: false, error: err.message });
    }
  }

  return res.status(405).json({ success: false, error: 'Method not allowed.' });
};
