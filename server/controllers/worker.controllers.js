// controllers/worker.controllers.js
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import Worker from "../models/worker.model.js";
import { normalizePhone } from "../utilis/normalizePhone.js";
import sendEmail from "../utilis/sendEmail.js";
import { userInfo } from "os";

const JWT_SECRET = process.env.JWT_SECRET;
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";

// ✅ Check phone (works for both admins & workers)
export const checkPhone = async (req, res) => {
  try {
    const { phone } = req.params;
    const normalizedPhone = normalizePhone(phone);

    if (!normalizedPhone) {
      return res.status(400).json({
        exists: false,
        message: "Invalid phone number format",
      });
    }

    const worker = await Worker.findOne({ phone: normalizedPhone });

    if (worker) {
      return res.status(200).json({
        exists: true,
        message: "User with this phone exists",
        worker: {
          id: worker._id,
          firstName: worker.firstName,
          lastName: worker.lastName,
          phone: worker.phone,
          role: worker.role,
        },
      });
    } else {
      return res.status(404).json({
        exists: false,
        message: "No user found with this phone",
      });
    }
  } catch (error) {
    console.error("Error checking phone:", error);
    res.status(500).json({
      message: "Server error while checking phone",
      error: error.message,
    });
  }
};

// ✅ Get all users (admin only should call this)
export const getWorkers = async (req, res) => {
  try {
    const workers = await Worker.find().select("-password -idNumber");
    res.status(200).json(workers);
  } catch (error) {
    console.error("Error fetching workers:", error.message);
    res.status(500).json({ message: "Server error while fetching workers" });
  }
};
/**
 *
 *
 * firstName,lastName,email,password,idNUmber,phone
 */

// ✅ Add Worker/Admin (admin only)
// controllers/worker.controllers.js (updated addWorker)
export const addWorker = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      password,
      idNumber,
      phone,
      profilePic,
      role,
    } = req.body;

    // 1. Validate input
    if (!firstName || !lastName || !email || !password || !idNumber || !phone) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // 2. Normalize email
    const normalizedEmail = email.trim().toLowerCase();

    // 3. Check if worker exists
    const existingUser = await Worker.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(400).json({ message: "Worker already exists" });
    }

    // 4. Validate and normalize phone
    let checkedPhone;
    try {
      checkedPhone = normalizePhone(phone);
    } catch (err) {
      return res.status(400).json({ message: "Invalid phone number format" });
    }

    // 5. Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 6. Role handling
    const normalizedRole = (role || "worker").toLowerCase();
    const mustChangePassword = normalizedRole !== "admin";

    // 7. Create worker
    const worker = await Worker.create({
      firstName,
      lastName,
      email: normalizedEmail,
      password: hashedPassword,
      idNumber,
      phone: checkedPhone,
      profilePic,
      role: normalizedRole,
      mustChangePassword,
    });

    // 8. Generate magic login token
    const token = jwt.sign(
      { workerId: worker._id, purpose: "magic_login" },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    // Ensure CLIENT_URL has no trailing slash to avoid //login
    const clientUrl = process.env.CLIENT_URL?.replace(/\/$/, "");
    const loginLink = `${clientUrl}/login?token=${token}`;

    console.log("Generated activation link:", loginLink);

    // 9. Prepare email content
    const subject = "🎉 Welcome to TipMEKE — Your Account is Ready!";
    const text = `Hi ${worker.firstName},\n\nWelcome aboard! Activate your account here:\n${loginLink}\n\nThis link expires in 1 hour.`;
    const html = `
      <div style="font-family:Arial,sans-serif;">
        <h2>Welcome to TipMEKE 🎉</h2>
        <p>Hi <b>${worker.firstName}</b>,</p>
        <p>Click below to set your password and activate your account:</p>
        <p><a href="${loginLink}" target="_blank" style="background:#1a73e8;color:#fff;padding:10px 15px;text-decoration:none;border-radius:5px;">Activate Your Account</a></p>
        <p>If the button doesn't work, copy and paste this link into your browser:</p>
        <p>${loginLink}</p>
      </div>
    `;

    // 10. Send welcome email
    try {
      await sendEmail(worker.email, subject, text, html);
      console.log(`Welcome email sent to ${worker.email}`);
    } catch (emailErr) {
      console.error("Error sending welcome email:", emailErr);
    }

    // 11. Return response (omit password)
    const { password: _, ...userInfo } = worker.toObject();
    res.status(201).json({ worker: userInfo });
  } catch (error) {
    console.error("Error registering worker:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ✅ Magic login (works for both)
export const magicLogin = async (req, res) => {
  try {
    const token = req.body.token || req.query.token;
    if (!token) return res.status(400).json({ message: "Token required" });

    let payload;
    try {
      payload = jwt.verify(token, JWT_SECRET);
    } catch (err) {
      return res.status(401).json({ message: "Invalid or expired login link" });
    }

    if (payload.purpose !== "magic_login" || !payload.workerId) {
      return res.status(400).json({ message: "Invalid login token" });
    }

    const worker = await Worker.findById(payload.workerId);
    if (!worker) return res.status(404).json({ message: "User not found" });

    // issue session JWT
    const sessionToken = jwt.sign(
      { workerId: worker._id, role: worker.role },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.cookie("token", sessionToken, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.json({
      message: "Magic login successful",
      worker: {
        id: worker._id,
        firstName: worker.firstName,
        lastName: worker.lastName,
        email: worker.email,
        phone: worker.phone,
        role: worker.role,
        mustChangePassword: worker.mustChangePassword,
      },
    });
  } catch (error) {
    console.error("magicLogin error:", error);
    return res.status(500).json({ message: error.message });
  }
};

// ✅ Login with email + password
export const loginWorker = async (req, res) => {
  try {
    const { email, password } = req.body;

    const worker = await Worker.findOne({ email });
    if (!worker) {
      return res.status(404).json({ message: "Worker not found" });
    }

    const isMatch = await bcrypt.compare(password, worker.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Check mustChangePassword only for invited non-admin workers
    if (worker.mustChangePassword && worker.role !== "admin") {
      return res.status(403).json({
        message: "Password reset required",
        mustChangePassword: true,
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      { workerId: worker._id, role: worker.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });

    res.json({ message: "Login successful", token, worker });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Reset password
export const resetPassword = async (req, res) => {
  try {
    const { workerId } = req.user;
    const { newPassword } = req.body;

    if (!newPassword) {
      return res.status(400).json({ message: "New password required" });
    }

    const hashed = await bcrypt.hash(newPassword, 10);

    await Worker.findByIdAndUpdate(workerId, {
      password: hashed,
      mustChangePassword: false,
    });

    res.json({ message: "Password reset successful" });
  } catch (error) {
    console.error("resetPassword error:", error);
    res.status(500).json({ message: error.message });
  }
};

// ✅ Current user
export const getCurrentWorker = async (req, res) => {
  try {
    if (!req.user?.worker) {
      if (req.user?.workerId) {
        const worker = await Worker.findById(req.user.workerId).select(
          "-password -idNumber"
        );
        if (!worker) return res.status(404).json({ message: "User not found" });
        return res.json({ user: worker });
      }
      return res.status(401).json({ message: "Not authenticated" });
    }

    return res.json({ user: req.user.worker });
  } catch (err) {
    console.error("getCurrentWorker error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};
