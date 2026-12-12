import { DEFAULT_PREFERENCES } from "./defaultPreferences";
import {
  preferencesChanged,
  preferencesReducer,
  preferencesReplaced,
} from "./preferencesSlice";

test("changes only the given preferences, without touching the old state", () => {
  const before = Object.freeze({ ...DEFAULT_PREFERENCES });
  const after = preferencesReducer(before, preferencesChanged({ timezone: "UTC" }));

  expect(after).toEqual({ ...DEFAULT_PREFERENCES, timezone: "UTC" });
  expect(before.timezone).toBe("");
});

test("replaces every preference", () => {
  const other = { ...DEFAULT_PREFERENCES, bookmarkLinks: [] };

  expect(
    preferencesReducer(DEFAULT_PREFERENCES, preferencesReplaced(other))
  ).toEqual(other);
});

// Checked by `npm run typecheck`: an unused @ts-expect-error is an error.
test("rejects preferences with a wrong name or type", () => {
  const actions = [
    preferencesChanged({ blurLevel: "5" }),
    // @ts-expect-error: the preference does not exist
    preferencesChanged({ blurLevl: "5" }),
    // @ts-expect-error: the preference is a boolean
    preferencesChanged({ AmPmTimerFormat: "yes" }),
  ];

  expect(actions).toHaveLength(3);
});
