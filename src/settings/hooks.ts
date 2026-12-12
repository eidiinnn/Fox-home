import { useDispatch, useSelector } from "react-redux";
import type { SettingsDispatch, SettingsState } from "./store";
import type { Media, Preferences } from "./types";

const useSettings = useSelector.withTypes<SettingsState>();

export const useSettingsDispatch = useDispatch.withTypes<SettingsDispatch>();

export const usePreference = <Name extends keyof Preferences>(name: Name) =>
  useSettings((state) => state.preferences[name]);

export const useMedia = <Name extends keyof Media>(name: Name) =>
  useSettings((state) => state.media[name]);

export const usePreferences = () => useSettings((state) => state.preferences);
