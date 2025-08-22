// routes/tip.route.js
import express from "express";
import {
  createTip,
  getTipsForUser,
  markTipAsPaid,
  
} from "../controllers/tip.controller.js";

const router = express.Router();

router.post("/", createTip);
router.get("/:userId", getTipsForUser);
router.patch("/:tipId/pay", markTipAsPaid);
export default router;
