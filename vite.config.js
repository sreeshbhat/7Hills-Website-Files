import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [
      react(),
      {
        name: 'local-resend-dev-middleware',
        configureServer(server) {
          server.middlewares.use(async (req, res, next) => {
            if (req.url === '/api/send-email' && req.method === 'POST') {
              let bodyStr = '';
              req.on('data', chunk => { bodyStr += chunk; });
              req.on('end', async () => {
                try {
                  const body = JSON.parse(bodyStr || '{}');
                  const apiKey = env.RESEND_API_KEY || process.env.RESEND_API_KEY;
                  const recipient = env.RESEND_TO_EMAIL || '7hillswalltexture@gmail.com';
                  const sender = env.RESEND_FROM_EMAIL || '7 Hills Wall Texture <noreply@7hillswalltexture.com>';

                  if (!apiKey || apiKey === 're_your_api_key_here') {
                    console.log('--- [LOCAL DEV RESEND SIMULATION] ---');
                    console.log('Recipient:', recipient);
                    console.log('Lead Data:', body);
                    console.log('-------------------------------------');
                    res.writeHead(200, { 'Content-Type': 'application/json' });
                    return res.end(JSON.stringify({
                      success: true,
                      mocked: true,
                      message: 'Lead simulated in local dev mode. Set RESEND_API_KEY to send live emails.',
                      lead: body
                    }));
                  }

                  // Live call to Resend if key exists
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
              });
            } else {
              next();
            }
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
