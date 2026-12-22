const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, '..', 'data');
const siteDataFile = path.join(dataDir, 'site-data.json');
const mediaFile = path.join(dataDir, 'media-library.json');

function ensureDataDir() {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
}

function readJsonSafe(filePath) {
  try {
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, 'utf8');
      return JSON.parse(raw);
    }
  } catch (err) {
    console.error(`[7Hills CMS] Failed to read ${filePath}:`, err);
  }
  return null;
}

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method === 'GET') {
    const siteData = readJsonSafe(siteDataFile);
    const mediaLibrary = readJsonSafe(mediaFile);
    return res.status(200).json({
      success: true,
      siteData,
      mediaLibrary
    });
  }

  if (req.method === 'POST') {
    try {
      const { siteData, mediaLibrary } = req.body || {};
      if (!siteData && !mediaLibrary) {
        return res.status(400).json({
          success: false,
          error: 'No siteData or mediaLibrary payload provided.'
        });
      }

      ensureDataDir();

      if (siteData && typeof siteData === 'object') {
        fs.writeFileSync(siteDataFile, JSON.stringify(siteData, null, 2), 'utf8');
      }

      if (Array.isArray(mediaLibrary)) {
        fs.writeFileSync(mediaFile, JSON.stringify(mediaLibrary, null, 2), 'utf8');
      }

      return res.status(200).json({
        success: true,
        savedAt: new Date().toISOString(),
        message: 'Changes published & saved to server!'
      });
    } catch (err) {
      console.error('[7Hills CMS] Failed to write CMS data:', err);
      return res.status(500).json({
        success: false,
        error: err.message || 'Failed to save CMS changes to server.'
      });
    }
  }

  return res.status(405).json({ success: false, error: 'Method not allowed.' });
};
