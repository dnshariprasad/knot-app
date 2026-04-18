import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export const generateAccessToken = (userId, email) => {
  return jwt.sign({ sub: userId, email, type: "access" }, env.JWT_SECRET, {
    expiresIn: "15m",
    algorithm: "HS256",
  });
};

export const generateRefreshToken = (userId) => {
  return jwt.sign({ sub: userId, type: "refresh" }, env.REFRESH_TOKEN_SECRET, {
    expiresIn: "7d",
    algorithm: "HS256",
  });
};

export const verifyAccessToken = (token) => {
  try {
    return jwt.verify(token, env.JWT_SECRET, { algorithms: ["HS256"] });
  } catch (error) {
    throw new Error("Invalid or expired token");
  }
};

export const verifyRefreshToken = (token) => {
  try {
    return jwt.verify(token, env.REFRESH_TOKEN_SECRET, {
      algorithms: ["HS256"],
    });
  } catch (error) {
    throw new Error("Invalid or expired refresh token");
  }
};

export const canonizeEmail = (email) => {
  return email.toLowerCase().trim();
};
