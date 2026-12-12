import { configureStore } from "@reduxjs/toolkit";
import { mediaReducer } from "./mediaSlice";
import { preferencesReducer } from "./preferencesSlice";
import type { Preferences } from "./types";

export function createSettingsStore(preferences: Preferences) {
  return configureStore({
    reducer: { preferences: preferencesReducer, media: mediaReducer },
    preloadedState: { preferences },
  });
}

export type SettingsStore = ReturnType<typeof createSettingsStore>;
export type SettingsState = ReturnType<SettingsStore["getState"]>;
export type SettingsDispatch = SettingsStore["dispatch"];
