
import "dotenv/config";
import pool from "../db.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { randomInt } from "node:crypto";

// In-memory OTP store
// email → { otp, expiresAt }
const otpstore = new Map();

// 🔹 Send OTP using Brevo Email API
export const sendotp = async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({
      message: "Email is required",
    });
  }

  try {
    // Generate secure 6-digit OTP
    const otp = randomInt(100000, 1000000).toString();

    // Check environment variables
    if (!process.env.BREVO_API_KEY || !process.env.EMAIL_USER) {
      throw new Error("Brevo environment variables are missing");
    }

    // Send email using Brevo HTTPS API
    const response = await fetch(
      "https://api.brevo.com/v3/smtp/email",
      {
        method: "POST",
        headers: {
          "api-key": process.env.BREVO_API_KEY,
          "Content-Type": "application/json",
          accept: "application/json",
        },
        body: JSON.stringify({
          sender: {
            name: "BeLikeTraveller",
            email: process.env.EMAIL_USER,
          },
          to: [
            {
              email: email,
            },
          ],
          subject: "Your OTP for BeLikeTraveller",
          textContent: `Your OTP is ${otp}. It will expire in 5 minutes.`,
        }),
        signal: AbortSignal.timeout(15000),
      }
    );

    // Handle Brevo API errors
    if (!response.ok) {
      const error = await response.text();
      throw new Error(
        `Brevo API error (${response.status}): ${error}`
      );
    }

    // Store OTP after email API accepts the request
    otpstore.set(email, {
      otp,
      expiresAt: Date.now() + 5 * 60 * 1000,
    });

    console.log("OTP email accepted successfully");

    res.json({
      message: "OTP sent successfully",
    });

  } catch (error) {
    console.error("OTP error:", error.message);

    res.status(500).json({
      message: "Failed to send OTP",
    });
  }
};

// 🔹 Verify OTP + Signup
export const signup = async (req, res) => {
  const { name, email, password, otp } = req.body;

  if (!name || !email || !password || !otp) {
    return res.status(400).json({
      message: "All fields are required",
    });
  }

  try {
    const record = otpstore.get(email);

    if (
      !record ||
      record.otp !== String(otp) ||
      Date.now() > record.expiresAt
    ) {
      return res.status(400).json({
        message: "Invalid or expired OTP",
      });
    }

    otpstore.delete(email);

    // Check whether user already exists
    const existing = await pool.query(
      "SELECT * FROM users WHERE email=$1",
      [email]
    );

    if (existing.rows.length > 0) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    // Hash password
    const hashpassword = await bcrypt.hash(password, 10);

    // Create new user
    const newUser = await pool.query(
      "INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING *",
      [name, email, hashpassword]
    );

    // Generate JWT token
    const token = jwt.sign(
      {
        id: newUser.rows[0].id,
        email: newUser.rows[0].email,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1h",
      }
    );

    res.json({
      message: "Signup successful",
      token,
      user: {
        id: newUser.rows[0].id,
        name: newUser.rows[0].name,
        email: newUser.rows[0].email,
      },
    });

  } catch (error) {
    console.error("Signup error:", error);

    res.status(500).json({
      message: "Signup failed",
    });
  }
};

// 🔹 Login
export const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: "Email and password required",
    });
  }

  try {
    // Find user
    const user = await pool.query(
      "SELECT * FROM users WHERE email=$1",
      [email]
    );

    if (user.rows.length === 0) {
      return res.status(401).json({
        message: "Invalid credentials",
      });
    }

    // Verify password
    const valid = await bcrypt.compare(
      password,
      user.rows[0].password
    );

    if (!valid) {
      return res.status(401).json({
        message: "Invalid credentials",
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      {
        id: user.rows[0].id,
        email: user.rows[0].email,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "30d",
      }
    );

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user.rows[0].id,
        name: user.rows[0].name,
        email: user.rows[0].email,
      },
    });

  } catch (error) {
    console.error("Login error:", error);

    res.status(500).json({
      message: "Login failed",
    });
  }
};

// 🔹 Reset Password With OTP
export const resetPasswordWithOTP = async (req, res) => {
  const { email, otp, password } = req.body;

  if (!email || !otp || !password) {
    return res.status(400).json({
      message: "All fields are required",
    });
  }

  try {
    const record = otpstore.get(email);

    // Verify OTP
    if (
      !record ||
      record.otp !== String(otp) ||
      Date.now() > record.expiresAt
    ) {
      return res.status(400).json({
        message: "Invalid or expired OTP",
      });
    }

    otpstore.delete(email);

    // Hash new password
    const hashed = await bcrypt.hash(password, 10);

    // Update password
    const result = await pool.query(
      "UPDATE users SET password=$1 WHERE email=$2",
      [hashed, email]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.json({
      message: "Password updated",
    });

  } catch (error) {
    console.error("Password reset error:", error);

    res.status(500).json({
      message: "Password reset failed",
    });
  }
};
