import express from "express";
import rateLimit from "express-rate-limit";
import { adminLogin } from "../controllers/admicController.js";

const router = express.Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message: "Too many login attempts. Try again later.",
  },
});

router.post("/login", loginLimiter, adminLogin);

export default router;