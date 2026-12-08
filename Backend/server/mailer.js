'use strict';

const fs = require('fs');

const LOG = '/var/log/graphic-scouts/mail.log';
const BASE = process.env.PUBLIC_BASE_URL || 'https://192.168.0.2';
const FROM = process.env.MAIL_FROM || 'no-reply@graphic-scouts.local';

let transport = null;
if (process.env.MAIL_MODE === 'smtp') {
  try {
    const nodemailer = require('nodemailer');
    transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      auth: process.env.SMTP_USER
        ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
        : undefined
    });
  } catch { /* fall back to console */ }
}

async function sendVerEmail(email, token) {
  const link = `${BASE}/verify.html?token=${token}`;
  const line = `${new Date().toISOString()} to=${email} link=${link}`;

  try { fs.appendFileSync(LOG, line + '\n'); } catch { /* non-fatal */ }
  console.log(`[mail] ${line}`);

  if (transport) {
    await transport.sendMail({
      from: FROM,
      to: email,
      subject: 'Verify your Graphic Scouts account',
      text: `Verify your account: ${link}`
    });
  }
}

module.exports = sendVerEmail;
