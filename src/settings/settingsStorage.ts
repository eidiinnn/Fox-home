import type { BackgroundFiles, CustomIcon, Preferences } from "./types";

export interface StoredMedia {
  background: BackgroundFiles | null;
  customIcons: CustomIcon[];
}

export interface SettingsStorage {
  loadPreferences(): Preferences;
  savePreferences(preferences: Preferences): void;
  loadMedia(): Promise<StoredMedia>;
  saveBackground(files: BackgroundFiles): Promise<void>;
  saveCustomIcons(icons: CustomIcon[]): Promise<void>;
}
