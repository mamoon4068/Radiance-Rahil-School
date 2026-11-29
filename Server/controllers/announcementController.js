import Announcement from "../models/Announcement.js";

// Current date according to Indian timezone
const getToday = () =>
  new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Kolkata",
  }).format(new Date());

// Accept only permitted fields
const getFields = (body) => {
  const fields = [
    "type",
    "title",
    "description",
    "date",
    "category",
    "location",
    "isPublished",
  ];

  return Object.fromEntries(
    fields
      .filter((field) => body[field] !== undefined)
      .map((field) => [field, body[field]])
  );
};

// Public events and notices
export const getAnnouncements = async (req, res) => {
  const today = getToday();

  const [events, notices] = await Promise.all([
    Announcement.find({
      type: "event",
      isPublished: true,
      date: { $gte: today },
    })
      .sort({ date: 1 })
      .limit(3)
      .lean(),

    Announcement.find({
      type: "notice",
      isPublished: true,
    })
      .sort({ createdAt: -1, _id: -1 })
      .limit(3)
      .lean(),
  ]);

  res.status(200).json({
    success: true,
    events,
    notices,
  });
};

// Admin: get all records
export const getAllAnnouncements = async (req, res) => {
  const announcements = await Announcement.find()
    .sort({ createdAt: -1 })
    .lean();

  res.status(200).json(announcements);
};

// Admin: create
export const createAnnouncement = async (req, res) => {
  const announcement = await Announcement.create(
    getFields(req.body)
  );

  res.status(201).json({
    success: true,
    message: "Announcement created successfully",
    announcement,
  });
};

// Admin: update
export const updateAnnouncement = async (req, res) => {
  const announcement = await Announcement.findByIdAndUpdate(
    req.params.id,
    { $set: getFields(req.body) },
    {
      new: true,
      runValidators: true,
    }
  );

  if (!announcement) {
    return res.status(404).json({
      message: "Announcement not found",
    });
  }

  res.status(200).json({
    success: true,
    message: "Announcement updated successfully",
    announcement,
  });
};

// Admin: delete
export const deleteAnnouncement = async (req, res) => {
  const announcement = await Announcement.findByIdAndDelete(
    req.params.id
  );

  if (!announcement) {
    return res.status(404).json({
      message: "Announcement not found",
    });
  }

  res.status(200).json({
    success: true,
    message: "Announcement deleted successfully",
  });
};