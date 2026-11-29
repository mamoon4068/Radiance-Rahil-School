import mongoose from "mongoose";

const tickerSchema = new mongoose.Schema(
  {
    text: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 180,
    },

    icon: {
      type: String,
      default: "📢",
      maxlength: 20,
    },

    sortOrder: {
      type: Number,
      default: 0,
      min: 0,
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    link: {
      type: String,
      default: "",
      maxlength: 500,
    },
  },
  { timestamps: true }
);

export default mongoose.model(
  "TickerNotice",
  tickerSchema
);