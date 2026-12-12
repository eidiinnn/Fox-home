import type { SettingsAction } from "./types";

// Checked by `npm run typecheck`: an unused @ts-expect-error is an error.
test("rejects settings with a wrong name or type", () => {
  const actions: SettingsAction[] = [
    { type: "SET_STATE_ITEM", item: "blurLevel", value: "5" },
    // @ts-expect-error: the setting does not exist
    { type: "SET_STATE_ITEM", item: "blurLevl", value: "5" },
    // @ts-expect-error: the setting is a boolean
    { type: "SET_STATE_ITEM", item: "AmPmTimerFormat", value: "yes" },
  ];

  expect(actions).toHaveLength(3);
});
