import { Router } from "express";

import upload from "../middleware/upload.js";
import verifyAdmin from "../middleware/adminAuth.js";

import {
  uploadMedia,
  getAllMedia,
} from "../controllers/mediaController.js";

const router = Router();

// Public gallery
router.get("/", getAllMedia);

// Admin-only upload
router.post(
  "/",
  verifyAdmin,
  upload.single("file"),
  uploadMedia
);

export default router;