const cache = new Map();

const getHolidays = async (year) => {
  const cached = cache.get(year);

  // Cache API response for 24 hours
  if (cached && Date.now() < cached.expiresAt) {
    return cached.data;
  }

  if (!process.env.CALENDARIFIC_API_KEY) {
    throw new Error("Calendar API is not configured");
  }

  const params = new URLSearchParams({
    api_key: process.env.CALENDARIFIC_API_KEY,
    country: "IN",
    location: "in-br",
    year: String(year),
  });

  const response = await fetch(
    `https://calendarific.com/api/v2/holidays?${params}`,
    {
      signal: AbortSignal.timeout(8000),
    }
  );

  if (!response.ok) {
    throw new Error("Calendar API unavailable");
  }

  const result = await response.json();
  const holidays = result.response?.holidays;

  if (!Array.isArray(holidays)) {
    throw new Error("Invalid calendar response");
  }

  const data = holidays.map((holiday) => ({
    title: holiday.name,
    description: holiday.description || "",
    date: holiday.date.iso.slice(0, 10),
    category: holiday.type?.[0] || "Holiday",
    location: "Bihar, India",
  }));

  cache.set(year, {
    data,
    expiresAt: Date.now() + 24 * 60 * 60 * 1000,
  });

  return data;
};

export const getBiharEvents = async (req, res) => {
  try {
    const today = new Intl.DateTimeFormat("sv-SE", {
      timeZone: "Asia/Kolkata",
    }).format(new Date());

    const year = Number(today.slice(0, 4));

    const currentYear = await getHolidays(year);

    let upcoming = currentYear.filter(
      (event) => event.date >= today
    );

    // Get next year's events if fewer than 3 remain
    if (upcoming.length < 3) {
      const nextYear = await getHolidays(year + 1);
      upcoming = [...upcoming, ...nextYear];
    }

    const events = upcoming
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(0, 3);

    res.status(200).json({
      success: true,
      source: "Calendarific",
      events,
    });
  } catch (error) {
    res.status(503).json({
      success: false,
      message: "Bihar calendar is temporarily unavailable",
    });
  }
};