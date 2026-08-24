export function passwordResetEmail(resetUrl: string) {
  const text = `Reset your YoutubersFa password: ${resetUrl}\n\nIf you didn't request this, you can ignore this email.`;
  const html = `
    <p>We received a request to reset your YoutubersFa password.</p>
    <p><a href="${resetUrl}">Click here to choose a new password</a>. This link expires in 1 hour.</p>
    <p>If you didn't request this, you can safely ignore this email.</p>
  `;
  return { subject: "Reset your password", html, text };
}
