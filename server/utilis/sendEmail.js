// utils/sendEmail.js
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config({ path: "/home/tinega/Documents/Projects/tipme/server/.env" });

/**
 * sendEmail(to, subject, text, html)
 * - Uses real SMTP in production if configured (EMAIL_USER + EMAIL_PASS or SMTP_* envs)
 * - Uses Ethereal (test inbox) in development or if production creds are missing
 */
const sendEmail = async (to, subject, text, html) => {
  try {
    let transporter;
    const nodeEnv = process.env.NODE_ENV || "development";

    // Prefer explicit SMTP settings if provided (more flexible than gmail-only)
    const hasSmtpEnv =
      process.env.SMTP_HOST &&
      process.env.SMTP_PORT &&
      (process.env.SMTP_USER || process.env.EMAIL_USER);

    if (nodeEnv === "production" && hasSmtpEnv) {
      // Production: use provided SMTP (works with Gmail via smtp.gmail.com or providers like SendGrid)
      transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT),
        secure: process.env.SMTP_SECURE === "true", // true for 465, false for 587/other
        auth: {
          user: process.env.SMTP_USER || process.env.EMAIL_USER,
          pass: process.env.SMTP_PASS || process.env.EMAIL_PASS,
        },
      });
      console.log("📤 sendEmail: using real SMTP transport");
    } else if (
      nodeEnv === "production" &&
      process.env.EMAIL_USER &&
      process.env.EMAIL_PASS
    ) {
      // Production fallback: gmail via service option
      transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      });
      console.log("📤 sendEmail: using Gmail SMTP transport");
    } else {
      // Development or missing prod creds: use Ethereal test account
      const testAccount = await nodemailer.createTestAccount();
      transporter = nodemailer.createTransport({
        host: "smtp.ethereal.email",
        port: 587,
        secure: false,
        auth: {
          user: testAccount.user,
          pass: testAccount.pass,
        },
      });
      console.log("🐣 sendEmail: using Ethereal test account (dev)");
    }

    const fromAddress =
      process.env.EMAIL_FROM ||
      process.env.EMAIL_USER ||
      '"TipMEKE" <no-reply@tipmeke.com>';

    const mailOptions = {
      from: fromAddress,
      to,
      subject,
      text,
      html: html || `<p>${text}</p>`,
    };

    const info = await transporter.sendMail(mailOptions);

    // Log helpful info
    console.log("✅ Email sent:", info.messageId || info.response);

    // If Ethereal, log preview URL so you can open email in browser
    const previewUrl = nodemailer.getTestMessageUrl
      ? nodemailer.getTestMessageUrl(info)
      : null;
    if (previewUrl) {
      console.log("📩 Preview URL:", previewUrl);
    }

    return { ok: true, info, previewUrl };
  } catch (err) {
    console.error("❌ sendEmail error:", err);
    return { ok: false, error: err.message || err };
  }
};

export default sendEmail;
