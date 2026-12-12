import { getDataFromDatabase } from "../indexDB/indexDbFunctions";
import type { SettingsState } from "./types";

export function readSavedSettings(): SettingsState | null {
  return JSON.parse(localStorage.getItem("settings") ?? "null");
}

export default function initialState(): SettingsState {
  const defaultObject: SettingsState = {
    bookmarkLinks: [
      "https://discord.com/channels/@me",
      "https://github.com/",
      "https://www.reddit.com/",
      "https://www.linkedin.com/",
      "https://web.whatsapp.com/",
      "https://www.notion.so/",
    ],
    AmPmTimerFormat: false,
    backgroundColor: "#000F16",
    textIconColor: "#96b1b0",
    backgroundColorOpacity: 0.1,
    backdropFilterBlur: 25,
    blurLevel: 2,
    borderRadius: 50,
    imagesFromDB: null,
    timezone: "",
  };
  const localStorageObject = readSavedSettings();

  getDataFromDatabase();
  if (!localStorageObject) {
    localStorage.setItem("settings", JSON.stringify(defaultObject));
    return defaultObject;
  } else {
    return localStorageObject;
  }
}
