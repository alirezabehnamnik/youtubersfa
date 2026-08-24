import nodemailer from "nodemailer";

let transporter: ReturnType<typeof nodemailer.createTransport> | null = null;

function getTransporter() {
  if (!process.env.SMTP_HOST) return null;

  transporter ??= nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: process.env.SMTP_USER
      ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD }
      : undefined,
  });

  return transporter;
}

// NEVER pass a `raw` option here with user-controlled content — nodemailer's
// `raw` sendMail option bypasses disableFileAccess/disableUrlAccess (known
// unpatched CVE, see memory/gotchas.md). Only ever build emails from
// `subject`/`html`/`text` fields we construct ourselves.
export async function sendMail(options: {
  to: string;
  subject: string;
  html: string;
  text: string;
}) {
  const client = getTransporter();

  if (!client) {
    console.info(
      `[email:dev] SMTP not configured — would send to ${options.to}: ${options.subject}`,
    );
    return;
  }

  await client.sendMail({
    from: process.env.SMTP_FROM ?? "YoutubersFa <no-reply@example.com>",
    to: options.to,
    subject: options.subject,
    html: options.html,
    text: options.text,
  });
}
