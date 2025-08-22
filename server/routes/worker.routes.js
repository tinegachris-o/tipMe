// server/routes/workers.js
import express from "express";
import {
  addWorker,
  loginWorker,
  getWorkers,
  checkPhone,
  resetPassword,
  magicLogin,
  getCurrentWorker,
} from "../controllers/worker.controllers.js";
import { verifyAdmin, verifyWorker } from "../utilis/auth.js";

const router = express.Router();

//// Admin creates a worker account
router.post("/register", verifyAdmin, addWorker);

// Worker magic link login (frontend will call this with token from URL)
router.post("/magic-login", magicLogin);

// Worker login (phone/password)
router.post("/login", loginWorker);

// Reset password (requires authenticated worker session)
router.post("/reset-password", verifyWorker, resetPassword);

// List all workers
router.get("/", getWorkers);

// Check worker phone
router.get("/check-phone/:phone", checkPhone);
router.get("/me", verifyWorker, getCurrentWorker);

export default router;
