// An empty timezone means the one of the browser.
export function formatTime(date, { twelveHours, timezone }) {
  const parts = new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: twelveHours ? "h12" : "h23",
    timeZone: timezone || undefined,
  }).formatToParts(date);
  const { hour, minute, dayPeriod } = Object.fromEntries(
    parts.map(({ type, value }) => [type, value])
  );

  return twelveHours ? `${hour}:${minute} ${dayPeriod}` : `${hour}:${minute}`;
}
