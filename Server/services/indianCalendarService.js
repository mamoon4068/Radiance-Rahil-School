const CALENDAR_URL =
  "https://calendar.google.com/calendar/ical/en.indian%23holiday%40group.v.calendar.google.com/public/basic.ics";
const CACHE_TTL_MS = 24 * 60 * 60 * 1000;

let calendarCache = {
  expiresAt: 0,
  events: [],
};

const getTodayInIndia = () =>
  new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Kolkata",
  }).format(new Date());

const decodeIcsText = (value) =>
  value
    .replace(/\\n/gi, " ")
    .replace(/\\,/g, ",")
    .replace(/\\;/g, ";")
    .replace(/\\\\/g, "\\")
    .trim();

const parseCalendar = (content) => {
  const lines = content
    .replace(/\r?\n[ \t]/g, "")
    .split(/\r?\n/);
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
        const slug = currentEvent.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "");

        events.push({
          type: "event",
          title: currentEvent.title,
          description:
            currentEvent.description ||
            `${currentEvent.title} is listed on the Indian public calendar.`,
          date: currentEvent.date,
          category: currentEvent.category || "Indian Calendar",
          location: "India",
          source: "indian-calendar",
          sourceId: `${currentEvent.date}-${slug}`,
          isPublished: true,
        });
      }

      currentEvent = null;
      continue;
    }

    const dateMatch = line.match(
      /^DTSTART(?:;[^:]*)?:(\d{4})(\d{2})(\d{2})/
    );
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

    const categoryMatch = line.match(/^CATEGORIES(?:;[^:]*)?:(.*)$/);
    if (categoryMatch) {
      currentEvent.category = decodeIcsText(categoryMatch[1]);
    }
  }

  const uniqueEvents = new Map();
  for (const event of events) {
    uniqueEvents.set(`${event.date}|${event.title.toLowerCase()}`, event);
  }

  return [...uniqueEvents.values()].sort((a, b) =>
    a.date.localeCompare(b.date)
  );
};

export const getUpcomingIndianCalendarEvents = async () => {
  const today = getTodayInIndia();
  const endDate = new Date(`${today}T00:00:00Z`);
  endDate.setUTCDate(endDate.getUTCDate() + 365);
  const lastDate = endDate.toISOString().slice(0, 10);

  let events = calendarCache.events;
  if (Date.now() >= calendarCache.expiresAt) {
    const response = await fetch(CALENDAR_URL, {
      headers: { Accept: "text/calendar" },
      signal: AbortSignal.timeout(15000),
    });

    if (!response.ok) {
      throw new Error(`Indian calendar request failed (${response.status})`);
    }

    events = parseCalendar(await response.text());
    if (events.length === 0) {
      throw new Error("Indian calendar returned no events");
    }

    calendarCache = {
      events,
      expiresAt: Date.now() + CACHE_TTL_MS,
    };
  }

  return events.filter(
    (event) => event.date >= today && event.date <= lastDate
  );
};
