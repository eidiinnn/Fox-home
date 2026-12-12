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
  let lastSave: Promise<void> = Promise.resolve();

  async function loadMedia() {
    const { background, customIcons } = await storage.loadMedia();
    if (background) store.dispatch(backgroundChanged(toUrls(background)));
    store.dispatch(customIconsChanged(customIcons));
  }

  async function saveBackground() {
    const files = unsavedBackground;
    if (!files) return;

    await storage.saveBackground(files);
    if (unsavedBackground === files) unsavedBackground = null;
  }

  async function save() {
    const { preferences, media } = store.getState();
    storage.savePreferences(preferences);

    // Independent, so a problem with the icons does not lose the background.
    const results = await Promise.allSettled([
      saveBackground(),
      media.customIcons && storage.saveCustomIcons(media.customIcons),
    ]);
    const failure = results.find((result) => result.status === "rejected");
    if (failure) throw failure.reason;
  }

  return {
    loadMedia,

    selectBackground(files) {
      unsavedBackground = files;
      store.dispatch(backgroundChanged(toUrls(files)));
    },

    save() {
      lastSave = save();
      return lastSave;
    },

    async discard() {
      unsavedBackground = null;
      store.dispatch(preferencesReplaced(storage.loadPreferences()));
      store.dispatch(backgroundChanged(null));
      store.dispatch(customIconsChanged(null));
      // A save may still be running, and its result is what must be loaded.
      await Promise.allSettled([lastSave]);
      await loadMedia();
    },
  };
}
