module.exports = async function handler(req, res) {
  // CORS Headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed. Use POST.' });
  }

  try {
    const {
      name,
      phone,
      email,
      message,
      service = 'Wall Texture / Stonecrete Inquiry',
      formSource = 'Website Lead Form'
    } = req.body || {};

    if (!name || !phone) {
      return res.status(400).json({
        success: false,
        error: 'Name and Phone number are required fields.'
      });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const recipientEmail = process.env.RESEND_TO_EMAIL || '7hillswalltexture@gmail.com';
    const senderEmail = process.env.RESEND_FROM_EMAIL || '7 Hills Wall Texture <noreply@7hillswalltexture.com>';

    const timestamp = new Date().toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'full',
      timeStyle: 'medium'
    });

    const cleanPhone = String(phone).replace(/\D/g, '');
    const whatsappLink = cleanPhone ? `https://wa.me/${cleanPhone.length === 10 ? '91' + cleanPhone : cleanPhone}` : null;

    // Rich HTML Email Template for 7Hills Wall Texture
    const htmlEmail = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #F1F5F9; margin: 0; padding: 24px; color: #1E293B; }
    .container { max-width: 620px; margin: 0 auto; background: #FFFFFF; border-radius: 14px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.06); border: 1px solid #E2E8F0; }
    .header { background: linear-gradient(135deg, #0F172A 0%, #1E293B 100%); color: #FFFFFF; padding: 28px 32px; border-bottom: 4px solid #DDA035; }
    .header h1 { margin: 0 0 6px 0; font-size: 22px; font-weight: 800; letter-spacing: -0.02em; }
    .header p { margin: 0; font-size: 13px; color: #94A3B8; text-transform: uppercase; letter-spacing: 0.08em; }
    .content { padding: 32px; }
    .badge { display: inline-block; background: #FEF3C7; color: #B45309; padding: 4px 12px; border-radius: 9999px; font-size: 12px; font-weight: 700; margin-bottom: 20px; }
    .lead-table { width: 100%; border-collapse: collapse; margin-bottom: 24px; font-size: 14px; }
    .lead-table td { padding: 12px 14px; border-bottom: 1px solid #F1F5F9; }
    .lead-table td.label { font-weight: 700; color: #64748B; width: 34%; }
    .lead-table td.value { font-weight: 600; color: #0F172A; }
    .lead-table td.value a { color: #DDA035; text-decoration: none; font-weight: 700; }
    .message-card { background: #F8FAFC; border-left: 4px solid #DDA035; padding: 16px 20px; border-radius: 0 8px 8px 0; margin-bottom: 24px; }
    .message-card h4 { margin: 0 0 8px 0; font-size: 13px; color: #64748B; text-transform: uppercase; letter-spacing: 0.05em; }
    .message-card p { margin: 0; font-size: 15px; color: #1E293B; line-height: 1.6; white-space: pre-wrap; }
    .actions { display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 24px; }
    .btn { display: inline-block; padding: 10px 18px; border-radius: 8px; font-size: 13px; font-weight: 700; text-decoration: none; text-align: center; }
    .btn-call { background: #DDA035; color: #FFFFFF; }
    .btn-wa { background: #25D366; color: #FFFFFF; }
    .btn-mail { background: #0F172A; color: #FFFFFF; }
    .footer { background: #F8FAFC; padding: 20px 32px; border-top: 1px solid #E2E8F0; text-align: center; font-size: 12px; color: #94A3B8; }
    .footer strong { color: #64748B; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <p>7Hills Wall Texture Bangalore</p>
      <h1>New Customer Inquiry Received</h1>
    </div>
    
    <div class="content">
      <div class="badge">Source: ${formSource}</div>

      <table class="lead-table">
        <tr>
          <td class="label">Customer Name:</td>
          <td class="value">${name}</td>
        </tr>
        <tr>
          <td class="label">Phone Number:</td>
          <td class="value">
            <a href="tel:${phone}">${phone}</a>
          </td>
        </tr>
        <tr>
          <td class="label">Email Address:</td>
          <td class="value">
            ${email ? `<a href="mailto:${email}">${email}</a>` : '<span style="color:#94A3B8;">Not provided</span>'}
          </td>
        </tr>
        <tr>
          <td class="label">Interested Finish:</td>
          <td class="value">${service}</td>
        </tr>
        <tr>
          <td class="label">Submitted At:</td>
          <td class="value" style="font-size: 12px; color: #64748B;">${timestamp} (IST)</td>
        </tr>
      </table>

      <div class="message-card">
        <h4>Customer Message / Requirements</h4>
        <p>${message || 'No additional message provided. Please call back directly.'}</p>
      </div>

      <div class="actions">
        <a href="tel:${phone}" class="btn btn-call">Call Customer</a>
        ${whatsappLink ? `<a href="${whatsappLink}" target="_blank" class="btn btn-wa">Open WhatsApp</a>` : ''}
        ${email ? `<a href="mailto:${email}?subject=Regarding your inquiry at 7Hills Wall Texture" class="btn btn-mail">Reply via Email</a>` : ''}
      </div>
    </div>

    <div class="footer">
      <strong>7Hills Wall Texture</strong> • Jayanagar 4th T Block, Bengaluru • +91 9611376688<br>
      Website: <a href="https://7hillswalltexture.com" style="color: #DDA035;">7hillswalltexture.com</a>
    </div>
  </div>
</body>
</html>
    `;

    // If API key is not yet provided, provide a development simulation
    if (!apiKey || apiKey === 're_your_api_key_here') {
      console.warn('[7Hills Resend] RESEND_API_KEY is not set. Simulating email dispatch to:', recipientEmail);
      return res.status(200).json({
        success: true,
        mocked: true,
        message: 'Inquiry received. Email delivery simulation succeeded (configure RESEND_API_KEY in environment variables to send live).',
        lead: { name, phone, email, message, service, recipientEmail }
      });
    }

    // Call Resend API
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey.trim()}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: senderEmail,
        to: [recipientEmail],
        reply_to: email || undefined,
        subject: `New Lead: ${name} (${phone}) - 7Hills Wall Texture`,
        html: htmlEmail
      })
    });

    const resendData = await response.json();

    if (!response.ok) {
      console.error('[7Hills Resend] Error response:', resendData);
      return res.status(response.status).json({
        success: false,
        error: resendData.message || 'Resend API returned an error.'
      });
    }

    return res.status(200).json({
      success: true,
      id: resendData.id,
      message: 'Email notification sent successfully to 7hillswalltexture@gmail.com'
    });

  } catch (error) {
    console.error('[7Hills Resend] Unexpected error:', error);
    return res.status(500).json({
      success: false,
      error: error.message || 'Internal server error processing email notification.'
    });
  }
}
