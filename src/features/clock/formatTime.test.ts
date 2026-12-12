import { formatTime } from "./formatTime";
import { TIMEZONES } from "./timezones";

const at = (time: string) => new Date(`2026-01-15T${time}:00Z`);

test.each([
  ["00:05", "00:05", "12:05 AM"],
  ["09:30", "09:30", "09:30 AM"],
  ["12:00", "12:00", "12:00 PM"],
  ["23:59", "23:59", "11:59 PM"],
])("formats %s", (time, full, half) => {
  const timezone = "UTC";

  expect(formatTime(at(time), { twelveHours: false, timezone })).toBe(full);
  expect(formatTime(at(time), { twelveHours: true, timezone })).toBe(half);
});

test("uses the timezone of the browser for an unknown one", () => {
  const twelveHours = false;

  expect(formatTime(at("12:00"), { twelveHours, timezone: "Not/AZone" })).toBe(
    formatTime(at("12:00"), { twelveHours, timezone: "" })
  );
});

test("supports every timezone of the list", () => {
  const times = TIMEZONES.map((timezone) =>
    formatTime(at("12:00"), { twelveHours: false, timezone })
  );

  expect(times).toHaveLength(591);
  times.forEach((time) => expect(time).toMatch(/^\d\d:\d\d$/));
});
