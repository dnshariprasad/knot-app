import { AuthError } from "../errors/AppError.js";
import { verifyAccessToken } from "../utils/tokenUtils.js";

export const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new AuthError("No authorization token provided");
    }

    const token = authHeader.slice(7);
    const decoded = verifyAccessToken(token);

    req.userId = decoded.sub;
    req.userEmail = decoded.email;
    next();
  } catch (error) {
    next(new AuthError(error.message || "Invalid token"));
  }
};
