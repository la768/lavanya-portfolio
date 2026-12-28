import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

const escapeHtml = (value = '') => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
}[character]));

const generateEmailTemplate = (name, email, userMessage) => `
  <div style="font-family: Arial, sans-serif; color: #333; padding: 20px; background-color: #f4f4f4;">
    <div style="max-width: 600px; margin: auto; background-color: #fff; padding: 20px; border-radius: 8px;">
      <h2 style="color: #007BFF;">New Message Received</h2>
      <p><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Message:</strong></p>
      <blockquote style="border-left: 4px solid #007BFF; padding-left: 10px; margin-left: 0;">${escapeHtml(userMessage).replace(/\n/g, '<br>')}</blockquote>
      <p style="font-size: 12px; color: #888;">Reply to this email to respond to the sender.</p>
    </div>
  </div>
`;

async function sendEmail(payload, message) {
  const { name, email, message: userMessage } = payload;
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth: {
      user: process.env.EMAIL_ADDRESS,
      pass: process.env.GMAIL_PASSKEY,
    },
  });

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_ADDRESS,
      to: process.env.EMAIL_ADDRESS,
      subject: `New Message From ${name}`,
      text: message,
      html: generateEmailTemplate(name, email, userMessage),
      replyTo: email,
    });
    return true;
  } catch (error) {
    console.error('Error while sending email:', error.message);
    return false;
  }
}

export async function POST(request) {
  try {
    const payload = await request.json();
    const { name, email, message: userMessage } = payload ?? {};
    if (![name, email, userMessage].every((value) => typeof value === 'string' && value.trim())) {
      return NextResponse.json({ success: false, message: 'Name, email, and message are required.' }, { status: 400 });
    }

    const hasEmail = Boolean(process.env.EMAIL_ADDRESS && process.env.GMAIL_PASSKEY);

    if (!hasEmail) {
      return NextResponse.json({
        success: false,
        message: 'Gmail delivery is not configured. Set EMAIL_ADDRESS and GMAIL_PASSKEY in the server .env.local file, then restart the app.',
      }, { status: 503 });
    }

    const text = `New message from ${name.trim()}\n\nEmail: ${email.trim()}\n\nMessage:\n\n${userMessage.trim()}`;
    const emailSuccess = await sendEmail(payload, text);

    if (emailSuccess) {
      return NextResponse.json({
        success: true,
        message: 'Email sent successfully!',
      });
    }

    return NextResponse.json({
      success: false,
      message: 'Email could not be delivered. Check EMAIL_ADDRESS, GMAIL_PASSKEY, and the server logs.',
    }, { status: 502 });
  } catch (error) {
    console.error('Contact API error:', error.message);
    return NextResponse.json({ success: false, message: 'Server error occurred while sending your message.' }, { status: 500 });
  }
}