import db from "../config/db.js";
import bcrypt from "bcrypt";
import crypto from "crypto";

// Temporary store for OTPs (for demo; you can store in DB later)
const otpStore = {};

// ✅ Step 1: Send OTP to registered phone
export const sendOtp = (req, res) => {
  const { username } = req.body;

  if (!username) {
    return res.status(400).json({ message: "Username is required!" });
  }

  const query = "SELECT phone FROM user WHERE username = ?";
  db.query(query, [username], (err, results) => {
    if (err) {
      console.error("❌ Database error:", err);
      return res.status(500).json({ message: "Server error" });
    }

    if (results.length === 0) {
      return res.status(404).json({ message: "User not found!" });
    }

    const phone = results[0].phone;
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // Store OTP temporarily in memory
    otpStore[username] = { otp, expiresAt: Date.now() + 2 * 60 * 1000 }; // 2 min validity

    console.log(`📱 OTP for ${username} (${phone}): ${otp}`); // <-- replace with SMS API later

    // Masked phone display
    const maskedPhone =
      phone.slice(0, 2) + "******" + phone.slice(-2);

    res.status(200).json({
      message: "OTP sent successfully!",
      maskedPhone,
    });
  });
};

// ✅ Step 2: Verify OTP
export const verifyOtp = (req, res) => {
  const { username, otp } = req.body;

  if (!username || !otp) {
    return res.status(400).json({ message: "Username and OTP are required!" });
  }

  const storedData = otpStore[username];
  if (!storedData) {
    return res.status(400).json({ message: "OTP not generated or expired!" });
  }

  if (Date.now() > storedData.expiresAt) {
    delete otpStore[username];
    return res.status(400).json({ message: "OTP expired!" });
  }

  if (storedData.otp !== otp) {
    return res.status(400).json({ message: "Invalid OTP!" });
  }

  // OTP valid
  delete otpStore[username];
  res.status(200).json({ message: "✅ OTP verified successfully!" });
};

// ✅ Step 3: Reset password
export const resetPassword = async (req, res) => {
  const { username, newPassword } = req.body;

  if (!username || !newPassword) {
    return res.status(400).json({ message: "Username and new password required" });
  }

  try {
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    const query = "UPDATE user SET password = ? WHERE username = ?";

    db.query(query, [hashedPassword, username], (err, result) => {
      if (err) {
        console.error("❌ Database error:", err);
        return res.status(500).json({ message: "Error updating password" });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "User not found!" });
      }

      res.status(200).json({ message: "✅ Password reset successful!" });
    });
  } catch (error) {
    console.error("❌ Hashing error:", error);
    res.status(500).json({ message: "Server error during password reset" });
  }
};
