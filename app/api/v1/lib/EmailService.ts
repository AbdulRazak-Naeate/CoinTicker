// /app/api/lib/EmailService.ts
import nodemailer from 'nodemailer';

export async function sendEmail(to: string, subject: string, text: string) {
  // Configure your SMTP transporter
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
     tls: {
        ciphers:'SSLv3'
    }
  });

  const mailOptions = {
    from: process.env.SMTP_FROM || 'no-reply@cointicker.com',
    to,
    subject,
    text,
  };

  try {
    await transporter.sendMail(mailOptions);
    return true;
  } catch (error) {
    console.error('Error sending email:', error);
    return false;
  }
}
