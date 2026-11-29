import express from "express";

import verifyAdmin from "../middleware/adminAuth.js";

import {
  getPublicTicker,
  getAdminTicker,
  createTicker,
  updateTicker,
  deleteTicker,
} from "../controllers/tickerController.js";

const router = express.Router();

// Public website
router.get("/", getPublicTicker);

// Admin dashboard - authentication required
router.get("/admin", verifyAdmin, getAdminTicker);

router.post("/", verifyAdmin, createTicker);

router.put("/:id", verifyAdmin, updateTicker);

router.delete("/:id", verifyAdmin, deleteTicker);

export default router;