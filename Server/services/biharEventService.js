const BIHAR_CALENDAR_URL = "https://www.officeholidays.com/ics/india/bihar";
const CACHE_TTL_MS = 24 * 60 * 60 * 1000;

let calendarCache = {
  expiresAt: 0,
  events: [],
};

const getTodayInIndia = () =>
  new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Kolkata",
  }).format(new Date());

const decodeIcsText = (value = "") =>
  value
    .replace(/\\n/gi, " ")
    .replace(/\\,/g, ",")
    .replace(/\\;/g, ";")
    .replace(/\\\\/g, "\\")
    .trim();

const parseBiharCalendar = (content) => {
  const lines = content.replace(/\r?\n[ \t]/g, "").split(/\r?\n/);
  const events = [];
  let currentEvent = null;

  for (const line of lines) {
    if (line === "BEGIN:VEVENT") {
      currentEvent = {};
      continue;
    }

    if (!currentEvent) continue;

    if (line === "END:VEVENT") {
      if (currentEvent.date && currentEvent.title) {
        const categoryMatch = currentEvent.title.match(/\(([^()]*)\)\s*$/);
        const title = currentEvent.title
          .replace(/^Bihar:\s*/i, "")
          .replace(/\s*\([^()]*\)\s*$/, "")
          .trim();

        events.push({
          type: "event",
          title,
          description:
            currentEvent.description || `${title} is listed on the Bihar holiday calendar.`,
          date: currentEvent.date,
          category: categoryMatch?.[1] || "Bihar Holiday",
          location: "Bihar, India",
          source: "bihar-calendar",
          sourceId: `bihar-${currentEvent.uid || `${currentEvent.date}-${title.toLowerCase()}`}`,
          isPublished: true,
        });
      }

      currentEvent = null;
      continue;
    }

    const dateMatch = line.match(/^DTSTART(?:;[^:]*)?:(\d{4})(\d{2})(\d{2})/);
    if (dateMatch) {
      currentEvent.date = `${dateMatch[1]}-${dateMatch[2]}-${dateMatch[3]}`;
      continue;
    }

    const summaryMatch = line.match(/^SUMMARY(?:;[^:]*)?:(.*)$/);
    if (summaryMatch) {
      currentEvent.title = decodeIcsText(summaryMatch[1]);
      continue;
    }

    const descriptionMatch = line.match(/^DESCRIPTION(?:;[^:]*)?:(.*)$/);
    if (descriptionMatch) {
      currentEvent.description = decodeIcsText(descriptionMatch[1]);
      continue;
    }

    const uidMatch = line.match(/^UID:(.*)$/);
    if (uidMatch) currentEvent.uid = decodeIcsText(uidMatch[1]);
  }

  const uniqueEvents = new Map();
  for (const event of events) {
    uniqueEvents.set(`${event.date}|${event.title.toLowerCase()}`, event);
  }

  return [...uniqueEvents.values()].sort((a, b) => a.date.localeCompare(b.date));
};

export const getUpcomingBiharCalendarEvents = async () => {
  const today = getTodayInIndia();
  const endDate = new Date(`${today}T00:00:00Z`);
  endDate.setUTCDate(endDate.getUTCDate() + 365);
  const lastDate = endDate.toISOString().slice(0, 10);

  let events = calendarCache.events;
  if (Date.now() >= calendarCache.expiresAt) {
    const response = await fetch(BIHAR_CALENDAR_URL, {
      headers: { Accept: "text/calendar" },
      signal: AbortSignal.timeout(15000),
    });

    if (!response.ok) {
      throw new Error(`Bihar calendar request failed (${response.status})`);
    }

    events = parseBiharCalendar(await response.text());
    if (events.length === 0) {
      throw new Error("Bihar calendar returned no events");
    }

    calendarCache = {
      events,
      expiresAt: Date.now() + CACHE_TTL_MS,
    };
  }

  return events.filter((event) => event.date >= today && event.date <= lastDate);
};

export const getBiharEvents = async (_req, res) => {
  try {
    const events = await getUpcomingBiharCalendarEvents();
    res.status(200).json({
      success: true,
      source: "Bihar holiday calendar",
      events: events.slice(0, 3),
    });
  } catch (_error) {
    res.status(503).json({
      success: false,
      message: "Bihar calendar is temporarily unavailable",
    });
  }
};
