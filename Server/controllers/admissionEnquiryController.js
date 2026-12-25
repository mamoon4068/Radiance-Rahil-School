
import AdmissionEnquiry, {
  grades,
} from "../models/admissionEnquiry.js";

// ========================================
// CREATE ADMISSION ENQUIRY
// POST /api/admission-enquiries
// ========================================

export const createAdmissionEnquiry = async (req, res) => {
  try {
    const {
      studentName,
      gradeRequired,
      parentName,
      phoneNumber,
      email,
      transport,
      pickupArea,
      message,
      consent,
      source,
    } = req.body || {};

    // Required field validation

    if (
      !studentName ||
      !gradeRequired ||
      !parentName ||
      !phoneNumber
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields",
      });
    }

    // Name validation

    const isValidName = (value) =>
      typeof value === "string" &&
      value.trim().length >= 2 &&
      value.trim().length <= 100;

    if (
      !isValidName(studentName) ||
      !isValidName(parentName)
    ) {
      return res.status(400).json({
        success: false,
        message: "Please enter valid names",
      });
    }

    // Class validation

    if (!grades.includes(gradeRequired)) {
      return res.status(400).json({
        success: false,
        message: "Please select a valid class",
      });
    }

    // Phone number validation

    if (
      typeof phoneNumber !== "string" ||
      !/^\d{10}$/.test(phoneNumber.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid 10-digit phone number",
      });
    }

    // Save enquiry in MongoDB

    const enquiry = await AdmissionEnquiry.create({
      studentName: studentName.trim(),
      gradeRequired,
      parentName: parentName.trim(),
      phoneNumber: phoneNumber.trim(),
      email,
      transport,
      pickupArea,
      message,
      consent,
      source,
    });

    console.log(
      "New admission enquiry received:",
      enquiry._id
    );

    return res.status(201).json({
      success: true,
      message: "Admission Enquiry Submitted Successfully!",
    });

  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: Object.values(error.errors)[0].message,
      });
    }

    console.error(
      "Admission enquiry error:",
      error.name
    );

    return res.status(500).json({
      success: false,
      message: "Unable to submit admission enquiry",
    });
  }
};

// ========================================
// GET ALL ADMISSION ENQUIRIES
// GET /api/admission-enquiries
// ADMIN ONLY
// ========================================

export const getAdmissionEnquiries = async (req, res) => {
  try {
    const page = Number(req.query.page || 1);
    const limit = 50;

    if (
      !Number.isSafeInteger(page) ||
      page < 1 ||
      page > 100000
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid page number",
      });
    }

    const skip = (page - 1) * limit;

    const [enquiries, total] = await Promise.all([
      AdmissionEnquiry.find()
        .sort({ createdAt: -1, _id: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),

      AdmissionEnquiry.countDocuments(),
    ]);

    res.set("Cache-Control", "no-store");

    return res.status(200).json({
      success: true,
      total,
      page,
      totalPages: Math.max(
        1,
        Math.ceil(total / limit)
      ),
      enquiries,
    });

  } catch (error) {
    console.error(
      "Fetch enquiry error:",
      error.name
    );

    return res.status(500).json({
      success: false,
      message: "Unable to fetch admission enquiries",
    });
  }
};

// DELETE /api/admission-enquiries/:id
// ADMIN ONLY
export const deleteAdmissionEnquiry = async (req, res) => {
  try {
    const enquiry = await AdmissionEnquiry.findByIdAndDelete(req.params.id);

    if (!enquiry) {
      return res.status(404).json({
        success: false,
        message: "Admission enquiry not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Admission enquiry deleted successfully",
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid admission enquiry ID",
      });
    }

    console.error("Delete enquiry error:", error.name);
    return res.status(500).json({
      success: false,
      message: "Unable to delete admission enquiry",
    });
  }
};
