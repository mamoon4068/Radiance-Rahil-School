import express from "express";

import {
  getAnnouncements,
  getAllAnnouncements,
  createAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
  syncIndianCalendar,
  syncBiharCalendar,
} from "../controllers/announcementController.js";

import adminAuth from "../middleware/adminAuth.js";
import { getBiharEvents } from "../services/biharEventService.js";

const router = express.Router();

// Public routes
router.get("/", getAnnouncements);
router.get("/bihar-events", getBiharEvents);

// Protected admin routes
router.get("/admin", adminAuth, getAllAnnouncements);
router.post("/admin/sync-indian-calendar", adminAuth, syncIndianCalendar);
router.post("/admin/sync-bihar-calendar", adminAuth, syncBiharCalendar);
router.post("/", adminAuth, createAnnouncement);
router.patch("/:id", adminAuth, updateAnnouncement);
router.delete("/:id", adminAuth, deleteAnnouncement);

export default router;
