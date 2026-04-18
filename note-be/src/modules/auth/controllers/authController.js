import { authService } from "../services/authService.js";
import {
  validateSignUp,
  validateSignIn,
  validatePasswordReset,
} from "../validators/authValidators.js";
import { ValidationError } from "../../../errors/AppError.js";
import { verifyRefreshToken } from "../../../utils/tokenUtils.js";
import { RefreshToken } from "../models/RefreshTokenModel.js";
import bcryptjs from "bcryptjs";
import { env } from "../../../config/env.js";

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: env.NODE_ENV === "production",
  sameSite: env.NODE_ENV === "production" ? "strict" : "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  path: "/",
};

export const authController = {
  async signUp(req, res, next) {
    try {
      const { error, value } = validateSignUp(req.body);
      if (error) throw new ValidationError(error.details[0].message);

      const result = await authService.signUp(
        value.email,
        value.password,
        value.firstName,
        value.lastName,
      );
      res.status(201).json(result);
    } catch (err) {
      next(err);
    }
  },

  async verifyEmail(req, res, next) {
    try {
      const { token, email } = req.query;
      if (!token || !email) {
        throw new ValidationError("Token and email are required");
      }

      const result = await authService.verifyEmail(token, email);
      res.status(200).json(result);
    } catch (err) {
      next(err);
    }
  },

  async signIn(req, res, next) {
    try {
      const { error, value } = validateSignIn(req.body);
      if (error) throw new ValidationError(error.details[0].message);

      const result = await authService.signIn(value.email, value.password);

      // Set refresh token in HTTP-only cookie
      res.cookie("refreshToken", result.refreshToken, COOKIE_OPTIONS);

      res.status(200).json({
        accessToken: result.accessToken,
        user: result.user,
      });
    } catch (err) {
      next(err);
    }
  },

  async forgotPassword(req, res, next) {
    try {
      const { email } = req.body;
      if (!email) throw new ValidationError("Email is required");

      const result = await authService.forgotPassword(email);
      res.status(200).json(result);
    } catch (err) {
      next(err);
    }
  },

  async resetPassword(req, res, next) {
    try {
      const { error, value } = validatePasswordReset(req.body);
      if (error) throw new ValidationError(error.details[0].message);

      const result = await authService.resetPassword(
        value.token,
        value.email,
        value.newPassword,
      );
      res.status(200).json(result);
    } catch (err) {
      next(err);
    }
  },

  async refreshToken(req, res, next) {
    try {
      const token = req.cookies.refreshToken;
      if (!token) throw new ValidationError("Refresh token not found");

      const decoded = verifyRefreshToken(token);

      // Verify token exists in DB and is active
      const storedToken = await RefreshToken.findOne({
        userId: decoded.sub,
        active: true,
      });
      if (!storedToken)
        throw new ValidationError("Refresh token invalid or expired");

      const isTokenValid = await bcryptjs.compare(token, storedToken.token);
      if (!isTokenValid) throw new ValidationError("Refresh token invalid");

      const result = await authService.refreshAccessToken(decoded.sub);
      res.status(200).json(result);
    } catch (err) {
      next(err);
    }
  },

  async logout(req, res, next) {
    try {
      // Invalidate all refresh tokens for this user in the DB
      await RefreshToken.updateMany(
        { userId: req.userId, active: true },
        { active: false },
      );

      // Clear the cookie
      res.clearCookie("refreshToken", {
        httpOnly: true,
        secure: env.NODE_ENV === "production",
        sameSite: env.NODE_ENV === "production" ? "strict" : "lax",
        path: "/",
      });

      res.status(200).json({ message: "Logged out successfully" });
    } catch (err) {
      next(err);
    }
  },
};
