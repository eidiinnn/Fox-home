// An empty timezone means the one of the browser.
interface ClockFormat {
  twelveHours: boolean;
  timezone: string;
}

// Falls back to the timezone of the browser when it does not know the saved one.
function createFormatter(
  options: Intl.DateTimeFormatOptions,
  timezone: string
) {
  try {
    return new Intl.DateTimeFormat("en-US", {
      ...options,
      timeZone: timezone || undefined,
    });
  } catch {
    return new Intl.DateTimeFormat("en-US", options);
  }
}

export function formatTime(
  date: Date,
  { twelveHours, timezone }: ClockFormat
): string {
  const formatter = createFormatter(
    {
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: twelveHours ? "h12" : "h23",
    },
    timezone
  );
  const parts = formatter.formatToParts(date);
  const { hour, minute, dayPeriod } = Object.fromEntries(
    parts.map(({ type, value }) => [type, value])
  );

  return twelveHours ? `${hour}:${minute} ${dayPeriod}` : `${hour}:${minute}`;
}
