import express from "express";

import {
  getAnnouncements,
  getAllAnnouncements,
  createAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
} from "../controllers/announcementController.js";

import adminAuth from "../middleware/adminAuth.js";
import { getBiharEvents } from "../services/biharEventService.js";

const router = express.Router();

// Public routes
router.get("/", getAnnouncements);
router.get("/bihar-events", getBiharEvents);

// Protected admin routes
router.get("/admin", adminAuth, getAllAnnouncements);
router.post("/", adminAuth, createAnnouncement);
router.patch("/:id", adminAuth, updateAnnouncement);
router.delete("/:id", adminAuth, deleteAnnouncement);

export default router;