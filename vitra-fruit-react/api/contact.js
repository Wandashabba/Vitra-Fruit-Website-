const nodemailer = require('nodemailer');
const { createRateLimiter } = require('./_lib/rate-limit');

// Five messages per IP per ten minutes is plenty for a contact form.
const isRateLimited = createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1000 });

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function clean(value, max) {
  return String(value == null ? '' : value).replace(/\s+/g, ' ').trim().slice(0, max);
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  if (isRateLimited(req)) {
    return res.status(429).json({ error: 'Too many messages from this connection. Please try again a little later.' });
  }

  let body = req.body || {};
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch (e) { body = {}; }
  }

  // Honeypot: bots fill it, people never see it. Pretend it worked.
  if (clean(body._honey, 50)) {
    return res.status(200).json({ success: true });
  }

  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const phone = clean(body.phone, 40);
  const message = String(body.message == null ? '' : body.message).trim().slice(0, 4000);

  if (name.length < 2) return res.status(400).json({ error: 'Please enter your full name.' });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return res.status(400).json({ error: 'Please enter a valid email address.' });
  if (message.length < 10) return res.status(400).json({ error: 'Message should be at least 10 characters.' });

  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    return res.status(503).json({ error: 'Mail is not configured.' });
  }

  const smtpPort = parseInt(process.env.SMTP_PORT || '587', 10);
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtpout.secureserver.net',
    port: smtpPort,
    secure: smtpPort === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS.replace(/\s+/g, ''),
    },
    connectionTimeout: 10000,
    socketTimeout: 15000,
  });

  const lines = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone || '-'}`,
    '',
    message,
  ];
  const html = `
    <div style="font-family: Arial, sans-serif; font-size: 15px; color: #111; line-height: 1.6;">
      <h2 style="margin: 0 0 16px;">New message from the website contact form</h2>
      <p><strong>Name:</strong> ${escapeHtml(name)}<br />
         <strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a><br />
         <strong>Phone:</strong> ${escapeHtml(phone || '-')}</p>
      <p style="white-space: pre-wrap; border-left: 3px solid #C03030; padding-left: 12px;">${escapeHtml(message)}</p>
    </div>`;

  try {
    await transporter.sendMail({
      from: `"VitraFruits Website" <${process.env.SMTP_USER}>`,
      to: process.env.ORDER_EMAIL_TO || process.env.SMTP_USER,
      replyTo: `"${name.replace(/["\\]/g, '')}" <${email}>`,
      subject: `Contact form: ${name}`,
      text: lines.join('\n'),
      html,
    });
  } catch (err) {
    console.error('Contact form email failed:', err && err.message ? err.message : err);
    return res.status(502).json({ error: 'Could not send your message right now. Please try again shortly.' });
  }

  return res.status(200).json({ success: true });
};
