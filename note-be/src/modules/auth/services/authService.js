import crypto from "crypto";
import bcryptjs from "bcryptjs";
import { User } from "../models/User.js";
import { RefreshToken } from "../models/RefreshTokenModel.js";
import { AuthError, ValidationError } from "../../../errors/AppError.js";
import {
  generateAccessToken,
  generateRefreshToken,
  canonizeEmail,
} from "../../../utils/tokenUtils.js";
import { env } from "../../../config/env.js";

export const authService = {
  // Sign up - Create new user
  async signUp(email, password, firstName, lastName) {
    const canonizedEmail = canonizeEmail(email);

    // Check if user already exists
    const existingUser = await User.findOne({ email: canonizedEmail });
    if (existingUser) {
      throw new ValidationError("Email already registered");
    }

    // Create user (email verification disabled)
    const user = await User.create({
      email: canonizedEmail,
      password,
      firstName,
      lastName,
      emailVerified: true,
    });

    return {
      message: "Sign up successful.",
      email: user.email,
    };
  },

  // Verify email
  async verifyEmail(token, email) {
    const canonizedEmail = canonizeEmail(email);
    const user = await User.findOne({ email: canonizedEmail }).select(
      "+emailVerificationToken +emailVerificationExpires",
    );

    if (!user) {
      return { success: true }; // Don't reveal if email exists
    }

    // Check token validity and expiration
    if (
      !user.emailVerificationToken ||
      user.emailVerificationExpires < new Date()
    ) {
      throw new AuthError("Verification token expired or invalid");
    }

    // Compare tokens
    const isValid = await bcryptjs.compare(token, user.emailVerificationToken);
    if (!isValid) {
      throw new AuthError("Invalid verification token");
    }

    // Mark email as verified
    user.emailVerified = true;
    user.emailVerificationToken = undefined;
    user.emailVerificationExpires = undefined;
    await user.save();

    return { message: "Email verified successfully" };
  },

  // Sign in
  async signIn(email, password) {
    const canonizedEmail = canonizeEmail(email);

    // Find user and get password
    const user = await User.findOne({ email: canonizedEmail }).select(
      "+password",
    );
    if (!user) {
      throw new AuthError("Invalid email or password");
    }

    // Compare passwords
    const isPasswordCorrect = await user.comparePassword(password);
    if (!isPasswordCorrect) {
      throw new AuthError("Invalid email or password");
    }

    // Generate tokens
    const accessToken = generateAccessToken(user._id, user.email);
    const refreshToken = generateRefreshToken(user._id);

    // Invalidate previous active refresh tokens, then store new one
    await RefreshToken.updateMany(
      { userId: user._id, active: true },
      { active: false },
    );
    await RefreshToken.create({
      userId: user._id,
      token: await bcryptjs.hash(refreshToken, 10),
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      active: true,
    });

    return {
      accessToken,
      refreshToken,
      user: {
        id: user._id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
      },
    };
  },

  // Forgot password - send reset email
  async forgotPassword(email) {
    const canonizedEmail = canonizeEmail(email);
    const user = await User.findOne({ email: canonizedEmail });

    // Always return success to prevent email enumeration
    if (!user) {
      return { success: true, message: "If the email exists, a reset link has been sent." };
    }

    // Generate reset token
    const resetToken = crypto.randomBytes(32).toString("hex");
    const hashedToken = await bcryptjs.hash(resetToken, 10);

    // Store token with expiration (30 minutes)
    user.passwordResetToken = hashedToken;
    user.passwordResetExpires = new Date(Date.now() + 30 * 60 * 1000);
    await user.save();

    return { success: true, message: "If the email exists, a reset link has been sent." };
  },

  // Reset password
  async resetPassword(token, email, newPassword) {
    const canonizedEmail = canonizeEmail(email);
    const user = await User.findOne({ email: canonizedEmail }).select(
      "+passwordResetToken +passwordResetExpires",
    );

    if (!user || user.passwordResetExpires < new Date()) {
      throw new AuthError("Password reset token invalid or expired");
    }

    // Verify token
    const isValid = await bcryptjs.compare(token, user.passwordResetToken);
    if (!isValid) {
      throw new AuthError("Invalid password reset token");
    }

    // Update password
    user.password = newPassword;
    user.passwordResetToken = undefined;
    user.passwordResetExpires = undefined;
    user.passwordChangedAt = new Date();

    await user.save();

    // Invalidate all refresh tokens (force re-login on all devices)
    await RefreshToken.deleteMany({ userId: user._id });

    return {
      message:
        "Password reset successfully. Please sign in with your new password.",
    };
  },

  // Refresh access token
  async refreshAccessToken(userId) {
    const user = await User.findById(userId);
    if (!user || !user.isActive) {
      throw new AuthError("User not found or inactive");
    }

    const accessToken = generateAccessToken(user._id, user.email);
    return { accessToken };
  },
};
