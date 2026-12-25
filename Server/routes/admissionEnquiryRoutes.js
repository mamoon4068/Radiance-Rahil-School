
import express from "express";
import { rateLimit } from "express-rate-limit";

import {
  createAdmissionEnquiry,
  getAdmissionEnquiries,
  deleteAdmissionEnquiry,
} from "../controllers/admissionEnquiryController.js";

import adminAuth from "../middleware/adminAuth.js";

const router = express.Router();

// Limit excessive form submissions

const enquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,

  message: {
    success: false,
    message: "Too many requests. Please try again later.",
  },
});

// Public route

router.post(
  "/",
  enquiryLimiter,
  createAdmissionEnquiry
);

// Protected admin route

router.get(
  "/",
  adminAuth,
  getAdmissionEnquiries
);

router.delete(
  "/:id",
  adminAuth,
  deleteAdmissionEnquiry
);

export default router;
