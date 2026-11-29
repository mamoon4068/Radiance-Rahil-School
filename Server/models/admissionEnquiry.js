
import mongoose from "mongoose";

export const grades = [
  "Nursery",
  "LKG",
  "UKG",
  "Class 1",
  "Class 2",
  "Class 3",
  "Class 4",
  "Class 5",
  "Class 6",
  "Class 7",
  "Class 8",
];

const admissionEnquirySchema = new mongoose.Schema(
  {
    studentName: {
      type: String,
      required: [true, "Student name is required"],
      trim: true,
      minlength: 2,
      maxlength: 100,
    },

    gradeRequired: {
      type: String,
      required: [true, "Please select a class"],
      enum: grades,
    },

    parentName: {
      type: String,
      required: [true, "Parent name is required"],
      trim: true,
      minlength: 2,
      maxlength: 100,
    },

    email: { type: String, trim: true, maxlength: 254 },
    transport: { type: String, enum: ["Yes", "No", "Not decided"] },
    pickupArea: { type: String, trim: true, maxlength: 250 },
    message: { type: String, trim: true, maxlength: 1000 },
    consent: Boolean,
    source: { type: String, enum: ["Admissions Page"] },

    phoneNumber: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
      match: [
        /^\d{10}$/,
        "Enter a valid 10-digit phone number",
      ],
    },
  },
  {
    timestamps: true,
  }
);

admissionEnquirySchema.index({
  createdAt: -1,
  _id: -1,
});

const AdmissionEnquiry = mongoose.model(
  "AdmissionEnquiry",
  admissionEnquirySchema
);

export default AdmissionEnquiry;
