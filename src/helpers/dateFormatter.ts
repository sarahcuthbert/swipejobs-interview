const dateFormat = (timeZone: string) =>
  new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    timeZone,
  });

const dayFormat = (timeZone: string) =>
  new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    timeZone,
  });

const timeFormat = (timeZone: string) =>
  new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone,
  });

const timeZoneFormat = (timeZone: string) =>
  new Intl.DateTimeFormat("en-US", {
    timeZoneName: "short",
    timeZone,
  });

const getShortTimezone = (timezone: string, startDateTime: Date) => {
  return timeZoneFormat(timezone)
    .formatToParts(startDateTime)
    .find((p) => p.type === "timeZoneName")?.value;
};

export const getFormattedDateRange = (
  dates: { startDate: string; endDate: string },
  timezone: string,
) => {
  const startDateTime = new Date(dates.startDate);
  const endDateTime = new Date(dates.endDate);

  const month = dateFormat(timezone).format(startDateTime);
  const day = dayFormat(timezone).format(startDateTime);
  const startTime = timeFormat(timezone).format(startDateTime);
  const endTime = timeFormat(timezone).format(endDateTime);
  const shortTimezone = getShortTimezone(timezone, startDateTime);

  return `${month}, ${day} ${startTime} - ${endTime} ${shortTimezone}`.toUpperCase();
};
