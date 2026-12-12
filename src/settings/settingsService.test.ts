import { DEFAULT_PREFERENCES } from "./defaultPreferences";
import { customIconsChanged } from "./mediaSlice";
import { preferencesChanged } from "./preferencesSlice";
import { createSettingsService } from "./settingsService";
import type { SettingsStorage, StoredMedia } from "./settingsStorage";
import { createSettingsStore } from "./store";
import type { BackgroundFiles } from "./types";

const ICONS = [{ domain: "https://a.com/", icon: "data:," }];
const files = (name: string): BackgroundFiles => ({
  image: new Blob([], { type: `${name}/image` }),
  crop: new Blob([], { type: `${name}/crop` }),
});

// A storage in memory: no localStorage and no IndexedDB.
function setUp(media: StoredMedia = { background: null, customIcons: [] }) {
  const storage = {
    loadPreferences: vi.fn(() => DEFAULT_PREFERENCES),
    savePreferences: vi.fn(),
    loadMedia: vi.fn(async () => media),
    saveBackground: vi.fn(async () => {}),
    saveCustomIcons: vi.fn(async () => {}),
  } satisfies SettingsStorage;
  const store = createSettingsStore(storage.loadPreferences());
  return { store, storage, service: createSettingsService(store, storage) };
}

beforeEach(() => {
  URL.createObjectURL = (blob) => `blob:${(blob as Blob).type}`;
});

test("loads the stored media", async () => {
  const { store, service } = setUp({
    background: files("saved"),
    customIcons: ICONS,
  });
  await service.loadMedia();

  expect(store.getState().media).toEqual({
    background: { imageUrl: "blob:saved/image", cropUrl: "blob:saved/crop" },
    customIcons: ICONS,
  });
});

test("shows a selected background at once, but stores it only on save", async () => {
  const { store, storage, service } = setUp();
  const selected = files("new");
  service.selectBackground(selected);

  expect(store.getState().media.background?.cropUrl).toBe("blob:new/crop");
  expect(storage.saveBackground).not.toHaveBeenCalled();

  await service.save();
  await service.save();
  expect(storage.saveBackground).toHaveBeenCalledExactlyOnceWith(selected);
});

test("saves preferences and icons", async () => {
  const { store, storage, service } = setUp();
  store.dispatch(preferencesChanged({ blurLevel: "0" }));
  store.dispatch(customIconsChanged(ICONS));
  await service.save();

  expect(storage.savePreferences).toHaveBeenCalledWith({
    ...DEFAULT_PREFERENCES,
    blurLevel: "0",
  });
  expect(storage.saveCustomIcons).toHaveBeenCalledWith(ICONS);
  expect(storage.saveBackground).not.toHaveBeenCalled();
});

test("does not touch the stored icons before they are loaded", async () => {
  const { storage, service } = setUp();
  await service.save();

  expect(storage.saveCustomIcons).not.toHaveBeenCalled();
});

test("keeps a background that could not be stored for the next save", async () => {
  const { storage, service } = setUp();
  storage.saveBackground.mockRejectedValueOnce(new Error("full disk"));
  service.selectBackground(files("new"));

  await expect(service.save()).rejects.toThrow("full disk");
  await service.save();
  expect(storage.saveBackground).toHaveBeenCalledTimes(2);
});

test("stores the background even when the icons fail", async () => {
  const { store, storage, service } = setUp();
  storage.saveCustomIcons.mockRejectedValueOnce(new Error("full disk"));
  store.dispatch(customIconsChanged(ICONS));
  service.selectBackground(files("new"));

  await expect(service.save()).rejects.toThrow("full disk");
  expect(storage.saveBackground).toHaveBeenCalledOnce();
});

test("finishes a save before loading again on discard", async () => {
  const { store, storage, service } = setUp();
  const order: string[] = [];
  let finishIcons = () => {};
  storage.saveCustomIcons.mockImplementationOnce(
    () => new Promise<void>((resolve) => (finishIcons = resolve))
  );
  storage.loadMedia.mockImplementationOnce(async () => {
    order.push("load");
    return { background: null, customIcons: [] };
  });
  store.dispatch(customIconsChanged(ICONS));
  service.selectBackground(files("new"));

  const saving = service.save().then(() => order.push("saved"));
  const discarding = service.discard();
  finishIcons();
  await Promise.all([saving, discarding]);

  expect(storage.saveBackground).toHaveBeenCalledOnce();
  expect(order).toEqual(["saved", "load"]);
});

test("goes back to the stored settings on discard", async () => {
  const { store, storage, service } = setUp({
    background: files("saved"),
    customIcons: ICONS,
  });
  store.dispatch(preferencesChanged({ blurLevel: "0" }));
  store.dispatch(customIconsChanged([]));
  service.selectBackground(files("new"));
  await service.discard();

  expect(store.getState()).toEqual({
    preferences: DEFAULT_PREFERENCES,
    media: {
      background: { imageUrl: "blob:saved/image", cropUrl: "blob:saved/crop" },
      customIcons: ICONS,
    },
  });

  await service.save();
  expect(storage.saveBackground).not.toHaveBeenCalled();
});
