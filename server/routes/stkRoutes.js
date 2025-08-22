// routes/stkPushRoutes.js
import express from "express";
import { stkPush } from "../controllers/stkController.js";

const router = express.Router();

router.get("/stkpush", stkPush);

export default router;
