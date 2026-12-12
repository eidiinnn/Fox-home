import { backgroundChanged, customIconsChanged } from "./mediaSlice";
import { preferencesReplaced } from "./preferencesSlice";
import type { SettingsStorage } from "./settingsStorage";
import type { SettingsStore } from "./store";
import type { BackgroundFiles, BackgroundUrls } from "./types";

export interface SettingsService {
  loadMedia(): Promise<void>;
  selectBackground(files: BackgroundFiles): void;
  save(): Promise<void>;
  discard(): Promise<void>;
}

function toUrls({ image, crop }: BackgroundFiles): BackgroundUrls {
  return {
    imageUrl: URL.createObjectURL(image),
    cropUrl: URL.createObjectURL(crop),
  };
}

export function createSettingsService(
  store: SettingsStore,
  storage: SettingsStorage
): SettingsService {
  // Files stay out of the store, which only holds serializable values.
  let unsavedBackground: BackgroundFiles | null = null;

  async function loadMedia() {
    const { background, customIcons } = await storage.loadMedia();
    if (background) store.dispatch(backgroundChanged(toUrls(background)));
    store.dispatch(customIconsChanged(customIcons));
  }

  return {
    loadMedia,

    selectBackground(files) {
      unsavedBackground = files;
      store.dispatch(backgroundChanged(toUrls(files)));
    },

    async save() {
      const { preferences, media } = store.getState();
      storage.savePreferences(preferences);

      if (media.customIcons) await storage.saveCustomIcons(media.customIcons);
      if (unsavedBackground) {
        const files = unsavedBackground;
        await storage.saveBackground(files);
        if (unsavedBackground === files) unsavedBackground = null;
      }
    },

    async discard() {
      unsavedBackground = null;
      store.dispatch(preferencesReplaced(storage.loadPreferences()));
      store.dispatch(backgroundChanged(null));
      store.dispatch(customIconsChanged(null));
      await loadMedia();
    },
  };
}
