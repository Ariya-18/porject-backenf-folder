import express from "express";
import {
  sendOtp,
  verifyOtp,
  resetPassword
} from "../controllers/authController.js";

const router = express.Router();

// Step 1: Send OTP
router.post("/send-otp", sendOtp);

// Step 2: Verify OTP
router.post("/verify-otp", verifyOtp);

// Step 3: Reset Password
router.post("/reset-password", resetPassword);

export default router;
