import Announcement from "../models/Announcement.js";
import { getUpcomingIndianCalendarEvents } from "../services/indianCalendarService.js";
import { getUpcomingBiharCalendarEvents } from "../services/biharEventService.js";

// Current date according to Indian timezone
const getToday = () =>
  new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Kolkata",
  }).format(new Date());

const getEventIdentity = (title = "") =>
  title
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/\b(?:eve|day|holiday|festival)\b/g, " ")
    .replace(/\b\d+(?:st|nd|rd|th)\b/g, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

const eventDescriptions = {
  christmas: "Christmas celebrates the birth of Jesus Christ on 25 December.",
  "new years": "New Year's Day marks the start of a new calendar year.",
  "makar sankranti": "Makar Sankranti marks the harvest season and the Sun's transition into Capricorn.",
  "shab e barat": "Shab-e-Barat is a night of prayer and remembrance.",
  republic: "Republic Day marks the day India's Constitution came into effect in 1950.",
  "vasant panchami": "Vasant Panchami welcomes spring and honors Saraswati, the goddess of learning and arts.",
};

const getEventDescription = (event) => {
  if (/\bchristmas\s+eve\b/i.test(event.title)) {
    return "Christmas Eve is observed on the evening before Christmas Day.";
  }

  const knownDescription = eventDescriptions[getEventIdentity(event.title)];
  if (knownDescription) return knownDescription;

  const description = String(event.description || "")
    .replace(/\s*Information provided by\s+www\.officeholidays\.com\.?/gi, "")
    .trim();

  if (
    !description ||
    /to hide observances|google calendar settings|^observance\b|^(?:public|regional|national|bank)?\s*holiday\.?$/i.test(description)
  ) {
    return `${event.title} is observed in ${event.location || "India"}.`;
  }

  return description;
};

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

  const [schoolEvents, notices, biharEvents, managedBiharEvents] = await Promise.all([
    Announcement.find({
      type: "event",
      source: { $ne: "indian-calendar" },
      isPublished: true,
      isDeleted: { $ne: true },
      date: { $gte: today },
    })
      .sort({ date: 1 })
      .limit(50)
      .lean(),

    Announcement.find({
      type: "notice",
      isPublished: true,
      isDeleted: { $ne: true },
    })
      .sort({ createdAt: -1, _id: -1 })
      .limit(4)
      .lean(),

    getUpcomingBiharCalendarEvents().catch(() => []),

    Announcement.find({ source: "bihar-calendar" })
      .select("sourceId")
      .lean(),
  ]);

  const managedSourceIds = new Set(
    managedBiharEvents.map((event) => event.sourceId).filter(Boolean)
  );
  const uniqueEvents = new Map();

  for (const event of schoolEvents) {
    const key = getEventIdentity(event.title);
    if (!uniqueEvents.has(key)) uniqueEvents.set(key, event);
  }

  for (const event of biharEvents) {
    if (event.sourceId && managedSourceIds.has(event.sourceId)) continue;

    const key = getEventIdentity(event.title);
    if (!uniqueEvents.has(key)) uniqueEvents.set(key, event);
  }

  const events = [...uniqueEvents.values()]
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 3)
    .map((event) => ({
      ...event,
      description: getEventDescription(event),
    }));

  res.status(200).json({
    success: true,
    events,
    notices,
  });
};

// Admin: get all records
export const getAllAnnouncements = async (req, res) => {
  const announcements = await Announcement.find({ isDeleted: { $ne: true } })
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
  const announcement = await Announcement.findById(req.params.id);

  if (!announcement) {
    return res.status(404).json({
      message: "Announcement not found",
    });
  }

  if (announcement.source !== "admin" && announcement.sourceId) {
    announcement.isPublished = false;
    announcement.isDeleted = true;
    await announcement.save();
  } else {
    await announcement.deleteOne();
  }

  res.status(200).json({
    success: true,
    message: "Announcement deleted successfully",
  });
};

// Admin: import upcoming events from the Indian public calendar
export const syncIndianCalendar = async (_req, res) => {
  const events = await getUpcomingIndianCalendarEvents();

  if (events.length === 0) {
    return res.status(200).json({
      success: true,
      imported: 0,
      total: 0,
      message: "No upcoming Indian calendar events were found.",
    });
  }

  const operations = events.map((event) => ({
    updateOne: {
      filter: { sourceId: event.sourceId },
      update: {
        $setOnInsert: {
          ...event,
          source: "indian-calendar",
          isPublished: true,
        },
      },
      upsert: true,
    },
  }));

  const result = await Announcement.bulkWrite(operations);
  const imported = result.upsertedCount || 0;

  res.status(200).json({
    success: true,
    imported,
    total: events.length,
    message: imported
      ? `${imported} Indian calendar event${imported === 1 ? "" : "s"} added; ${events.length - imported} already existed.`
      : "All upcoming Indian calendar events are already in the admin list.",
  });
};

// Admin: import upcoming Bihar holidays for editing and publishing
export const syncBiharCalendar = async (_req, res) => {
  const events = await getUpcomingBiharCalendarEvents();

  if (events.length === 0) {
    return res.status(200).json({
      success: true,
      imported: 0,
      total: 0,
      message: "No upcoming Bihar calendar events were found.",
    });
  }

  const operations = events.map((event) => ({
    updateOne: {
      filter: { sourceId: event.sourceId },
      update: {
        $setOnInsert: {
          ...event,
          source: "bihar-calendar",
          isPublished: true,
          isDeleted: false,
        },
      },
      upsert: true,
    },
  }));

  const result = await Announcement.bulkWrite(operations);
  const imported = result.upsertedCount || 0;

  res.status(200).json({
    success: true,
    imported,
    total: events.length,
    message: imported
      ? `${imported} Bihar calendar event${imported === 1 ? "" : "s"} added; ${events.length - imported} already existed.`
      : "All upcoming Bihar calendar events are already in the admin list.",
  });
};
