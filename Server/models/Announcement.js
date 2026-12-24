import mongoose from "mongoose";

const announcementSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["event", "notice"],
      required: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
    },

    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: 2000,
    },

    date: {
      type: String,
      required: true,
      validate: {
        validator(value) {
          if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
            return false;
          }

          const parsed = new Date(value);

          return (
            !Number.isNaN(parsed.getTime()) &&
            parsed.toISOString().slice(0, 10) === value
          );
        },
        message: "Please enter a valid date",
      },
    },

    category: {
      type: String,
      trim: true,
      maxlength: 80,
      default: "General",
    },

    location: {
      type: String,
      trim: true,
      maxlength: 150,
      default: "School Campus",
    },

    isPublished: {
      type: Boolean,
      default: true,
    },

    source: {
      type: String,
      enum: ["admin", "indian-calendar", "bihar-calendar"],
      default: "admin",
    },

    sourceId: {
      type: String,
      trim: true,
    },

    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

announcementSchema.index({
  type: 1,
  isPublished: 1,
  date: 1,
});
announcementSchema.index({ sourceId: 1 }, { unique: true, sparse: true });

const Announcement = mongoose.model(
  "Announcement",
  announcementSchema
);

export default Announcement;
