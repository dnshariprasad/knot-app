import express from "express";
import { authController } from "../controllers/authController.js";
import { authMiddleware } from "../../../middleware/authMiddleware.js";

const router = express.Router();

router.post("/signup", authController.signUp);
router.get("/verify-email", authController.verifyEmail);
router.post("/signin", authController.signIn);
router.post("/forgot-password", authController.forgotPassword);
router.post("/reset-password", authController.resetPassword);
router.post("/refresh-token", authController.refreshToken);
router.post("/logout", authMiddleware, authController.logout);

export default router;
