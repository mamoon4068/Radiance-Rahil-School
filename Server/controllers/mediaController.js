
import cloudinary from "../config/cloudinary.js";
import Media from "../models/Media.js";

// UPLOAD PHOTO OR VIDEO
export const uploadMedia = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: "Please select an image or video",
    });
  }

  try {
    const resourceType = req.file.mimetype.startsWith("video/")
      ? "video"
      : "image";

    // Upload file buffer to Cloudinary
    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder: "radiance-rahil/gallery",
          resource_type: resourceType,
        },
        (error, uploaded) => {
          if (error) return reject(error);
          resolve(uploaded);
        }
      );

      stream.end(req.file.buffer);
    });

    // Save asset details in MongoDB
    let media;

    try {
      media = await Media.create({
        title: String(req.body.title || "School Media")
          .trim()
          .slice(0, 100),
        url: result.secure_url,
        publicId: result.public_id,
        resourceType: result.resource_type,
      });
    } catch (dbError) {
      // Remove uploaded asset if database save fails
      try {
        await cloudinary.uploader.destroy(result.public_id, {
          resource_type: result.resource_type,
        });
      } catch (cleanupError) {
        console.error("Cloudinary cleanup failed:", cleanupError);
      }

      throw dbError;
    }

    return res.status(201).json({
      success: true,
      message: "Media uploaded successfully",
      media,
    });
  } catch (error) {
    console.error("Media upload error:", error);

    return res.status(500).json({
      success: false,
      message: "Media upload failed",
    });
  }
};

// GET ALL UPLOADED MEDIA
export const getAllMedia = async (req, res) => {
  try {
    const media = await Media.find()
      .sort({ createdAt: -1 })
      .limit(50);

    res.status(200).json({
      success: true,
      media,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch media",
    });
  }
};
