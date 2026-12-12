import { DEFAULT_PREFERENCES } from "../settings/defaultPreferences";
import type { SettingsStorage } from "../settings/settingsStorage";
import { REMOVED_ICON, type Preferences } from "../settings/types";
import { iconDatabase, imageDatabase } from "./databases";

const PREFERENCES_KEY = "settings";
const BACKGROUND_KEY = "using";

// Media lived in the same object as the preferences. These keys are still
// written, always empty, so the saved format does not change.
interface SavedPreferences extends Preferences {
  imagesFromDB: null;
  customIcons?: null;
  customImage?: boolean;
}

function writePreferences(saved: SavedPreferences) {
  localStorage.setItem(PREFERENCES_KEY, JSON.stringify(saved));
}

export const browserStorage: SettingsStorage = {
  loadPreferences() {
    const saved: SavedPreferences | null = JSON.parse(
      localStorage.getItem(PREFERENCES_KEY) ?? "null"
    );
    if (!saved) {
      writePreferences({ ...DEFAULT_PREFERENCES, imagesFromDB: null });
      return DEFAULT_PREFERENCES;
    }

    const { imagesFromDB, customIcons, customImage, ...preferences } = saved;
    return preferences;
  },

  savePreferences(preferences) {
    writePreferences({ ...preferences, imagesFromDB: null, customIcons: null });
  },

  async loadMedia() {
    const [background, customIcons] = await Promise.all([
      imageDatabase.itens.get(BACKGROUND_KEY),
      iconDatabase.icons.toArray(),
    ]);

    return {
      background: background
        ? { image: background.image, crop: background.cropImage }
        : null,
      customIcons,
    };
  },

  async saveBackground({ image, crop }) {
    await imageDatabase.itens.put({
      primaryKey: BACKGROUND_KEY,
      image,
      cropImage: crop,
    });
  },

  async saveCustomIcons(icons) {
    const removed = icons.filter(({ icon }) => icon === REMOVED_ICON);
    const kept = icons.filter(({ icon }) => icon !== REMOVED_ICON);

    await iconDatabase.icons.bulkDelete(removed.map(({ domain }) => domain));
    await iconDatabase.icons.bulkPut(kept);
  },
};
