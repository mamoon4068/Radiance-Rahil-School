import mongoose from "mongoose";
import TickerNotice from "../models/TickerNotice.js";

const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

// Validate data before saving
const validateInput = (body) => {
  const {
    text,
    icon = "📢",
    sortOrder = 0,
    isActive = true,
    link = "",
  } = body || {};

  if (
    typeof text !== "string" ||
    text.trim().length < 3 ||
    text.trim().length > 180
  ) {
    return { error: "Text must be 3-180 characters" };
  }

  if (typeof icon !== "string" || icon.length > 20) {
    return { error: "Invalid icon" };
  }

  if (
    !Number.isInteger(sortOrder) ||
    sortOrder < 0 ||
    sortOrder > 9999
  ) {
    return { error: "Invalid display order" };
  }

  if (typeof isActive !== "boolean") {
    return { error: "Invalid status" };
  }

  if (typeof link !== "string" || link.length > 500) {
    return { error: "Invalid link" };
  }

  if (link) {
    const internal =
      link.startsWith("/") &&
      !link.startsWith("//") &&
      !link.includes("\\");

    let external = false;

    try {
      const url = new URL(link);
      external = ["http:", "https:"].includes(url.protocol);
    } catch {
      external = false;
    }

    if (!internal && !external) {
      return { error: "Use a valid HTTP(S) or internal URL" };
    }
  }

  return {
    data: {
      text: text.trim(),
      icon: icon.trim() || "📢",
      sortOrder,
      isActive,
      link: link.trim(),
    },
  };
};

// PUBLIC: Fetch active ticker notices
export const getPublicTicker = asyncHandler(
  async (req, res) => {
    res.set("Cache-Control", "no-store");

    const notices = await TickerNotice.find({
      isActive: true,
    })
      .sort({ sortOrder: 1, createdAt: 1 })
      .limit(50)
      .lean();

    res.json({ success: true, notices });
  }
);

// ADMIN: Fetch all notices
export const getAdminTicker = asyncHandler(
  async (req, res) => {
    const notices = await TickerNotice.find()
      .sort({ sortOrder: 1, createdAt: 1 })
      .lean();

    res.json({ success: true, notices });
  }
);

// ADMIN: Create
export const createTicker = asyncHandler(
  async (req, res) => {
    const result = validateInput(req.body);

    if (result.error) {
      return res.status(400).json({
        success: false,
        message: result.error,
      });
    }

    const notice = await TickerNotice.create(result.data);

    res.status(201).json({
      success: true,
      notice,
    });
  }
);

// ADMIN: Update / Activate / Deactivate
export const updateTicker = asyncHandler(
  async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid notice ID",
      });
    }

    const result = validateInput(req.body);

    if (result.error) {
      return res.status(400).json({
        success: false,
        message: result.error,
      });
    }

    const notice = await TickerNotice.findByIdAndUpdate(
      req.params.id,
      { $set: result.data },
      { new: true, runValidators: true }
    );

    if (!notice) {
      return res.status(404).json({
        success: false,
        message: "Notice not found",
      });
    }

    res.json({
      success: true,
      notice,
    });
  }
);

// ADMIN: Delete
export const deleteTicker = asyncHandler(
  async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid notice ID",
      });
    }

    const notice = await TickerNotice.findByIdAndDelete(
      req.params.id
    );

    if (!notice) {
      return res.status(404).json({
        success: false,
        message: "Notice not found",
      });
    }

    res.json({
      success: true,
      message: "Notice deleted successfully",
    });
  }
);