import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
  try {
    const secret = req.headers.get('x-mail-secret');
    const expectedSecret = process.env.MAIL_RELAY_SECRET || 'engnest_secret_mail_relay_2026';
    if (secret !== expectedSecret) {
      return NextResponse.json({ error: 'Unauthorized mail relay request' }, { status: 401 });
    }

    const body = await req.json();
    const { to, subject, html, text, from } = body;

    if (!to || !subject || !html) {
      return NextResponse.json(
        { error: 'Missing required email fields: to, subject, html' },
        { status: 400 },
      );
    }

    const smtpUser = (process.env.SMTP_USER || '').trim();
    const smtpPass = (process.env.SMTP_PASS || '').replace(/\s+/g, '');

    if (!smtpUser || !smtpPass) {
      return NextResponse.json(
        { error: 'SMTP_USER and SMTP_PASS are not configured on mail relay' },
        { status: 500 },
      );
    }

    const isGmailSender = smtpUser.toLowerCase().endsWith('@gmail.com');
    const normalizedFrom = typeof from === 'string' ? from.trim() : '';
    const sender =
      isGmailSender && (!normalizedFrom || !normalizedFrom.toLowerCase().includes(smtpUser.toLowerCase()))
        ? `EngNest <${smtpUser}>`
        : normalizedFrom || `EngNest <${smtpUser}>`;

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.SMTP_PORT || '465', 10),
      secure: process.env.SMTP_SECURE !== 'false',
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
    });

    const info = await transporter.sendMail({
      from: sender,
      replyTo: isGmailSender ? smtpUser : undefined,
      to,
      subject,
      html,
      text: text || '',
    });

    return NextResponse.json({
      success: true,
      messageId: info.messageId,
    });
  } catch (err: unknown) {
    console.error('[MailRelay API Error]:', err);
    const errorMessage = err instanceof Error ? err.message : 'Failed to send email via Mail Relay';
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 },
    );
  }
}
