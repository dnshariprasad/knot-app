import nodemailer from "nodemailer";
import { env } from "../config/env.js";

// For development, use Ethereal Email (fake SMTP service)
// For production, replace with real email service

export const createTransporter = () => {
  if (env.NODE_ENV === "development") {
    // Using Ethereal Email for testing - replace credentials with real ones
    return nodemailer.createTransport({
      host: "smtp.ethereal.email",
      port: 587,
      auth: {
        user: process.env.ETHEREAL_USER || "ethereal.email@example.com",
        pass: process.env.ETHEREAL_PASS || "ethereal-password",
      },
    });
  }

  // Production: using Gmail or other service
  return nodemailer.createTransport({
    service: env.EMAIL_SERVICE,
    auth: {
      user: env.EMAIL_USER,
      pass: env.EMAIL_PASSWORD,
    },
  });
};

export const sendVerificationEmail = async (email, verificationUrl) => {
  const transporter = createTransporter();

  const mailOptions = {
    from: env.EMAIL_USER,
    to: email,
    subject: "Verify Your Email - Note App",
    html: `
      <h2>Welcome to Note App!</h2>
      <p>Please verify your email by clicking the link below:</p>
      <a href="${verificationUrl}" style="display:inline-block;padding:10px 20px;background-color:#4CAF50;color:white;text-decoration:none;border-radius:5px;">
        Verify Email
      </a>
      <p>This link expires in 1 hour.</p>
      <p>If you didn't create this account, please ignore this email.</p>
    `,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log("Verification email sent:", info.response);
    return { success: true };
  } catch (error) {
    console.error("Email send error:", error);
    throw new Error("Failed to send verification email");
  }
};

export const sendPasswordResetEmail = async (email, resetUrl) => {
  const transporter = createTransporter();

  const mailOptions = {
    from: env.EMAIL_USER,
    to: email,
    subject: "Reset Your Password - Note App",
    html: `
      <h2>Password Reset Request</h2>
      <p>You requested to reset your password. Click the link below:</p>
      <a href="${resetUrl}" style="display:inline-block;padding:10px 20px;background-color:#2196F3;color:white;text-decoration:none;border-radius:5px;">
        Reset Password
      </a>
      <p>This link expires in 30 minutes.</p>
      <p>If you didn't request this, please ignore this email.</p>
    `,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log("Password reset email sent:", info.response);
    return { success: true };
  } catch (error) {
    console.error("Email send error:", error);
    throw new Error("Failed to send password reset email");
  }
};

export const sendPasswordChangedNotification = async (email) => {
  const transporter = createTransporter();

  const mailOptions = {
    from: env.EMAIL_USER,
    to: email,
    subject: "Your Password Has Been Changed - Note App",
    html: `
      <h2>Password Changed Successfully</h2>
      <p>Your password has been changed. If you didn't make this change, please contact us immediately.</p>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    return { success: true };
  } catch (error) {
    console.error("Email send error:", error);
    throw new Error("Failed to send password change notification");
  }
};
