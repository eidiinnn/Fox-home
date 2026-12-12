import { DEFAULT_PREFERENCES } from "../settings/defaultPreferences";
import { REMOVED_ICON } from "../settings/types";
import {
  DEFAULT_SETTINGS,
  readCustomIcons,
  readSettings,
  resetBrowserData,
  writeBackground,
  writeCustomIcon,
  writeSettings,
} from "../testing/browserData";

const ICON = "data:image/png;base64,aWNvbg==";

async function createStorage() {
  vi.resetModules();
  return (await import("./browserStorage")).browserStorage;
}

beforeEach(resetBrowserData);

test("stores the defaults on the first use", async () => {
  const storage = await createStorage();

  expect(storage.loadPreferences()).toEqual(DEFAULT_PREFERENCES);
  expect(readSettings()).toEqual(DEFAULT_SETTINGS);
});

test("reads the preferences of version 0.1.18, without the media", async () => {
  writeSettings({ blurLevel: "7.5", customImage: true });
  const storage = await createStorage();

  expect(storage.loadPreferences()).toEqual({
    ...DEFAULT_PREFERENCES,
    blurLevel: "7.5",
  });
});

test("writes the preferences in the format of version 0.1.18", async () => {
  const storage = await createStorage();
  storage.savePreferences({ ...DEFAULT_PREFERENCES, blurLevel: "0" });

  expect(readSettings()).toEqual({
    ...DEFAULT_SETTINGS,
    blurLevel: "0",
    customIcons: null,
  });
});

test("has no media on the first use", async () => {
  const storage = await createStorage();

  expect(await storage.loadMedia()).toEqual({
    background: null,
    customIcons: [],
  });
});

test("reads the media of version 0.1.18", async () => {
  await writeBackground(new Blob(["full"]), new Blob(["crop!"]));
  await writeCustomIcon("https://a.com/", ICON);
  const storage = await createStorage();
  const { background, customIcons } = await storage.loadMedia();

  expect(background?.image.size).toBe(4);
  expect(background?.crop.size).toBe(5);
  expect(customIcons).toEqual([{ domain: "https://a.com/", icon: ICON }]);
});

test("replaces the background", async () => {
  await writeBackground(new Blob(["old"]), new Blob(["old"]));
  const storage = await createStorage();
  await storage.saveBackground({
    image: new Blob(["newer"]),
    crop: new Blob(["ok"]),
  });

  const { background } = await storage.loadMedia();
  expect(background?.image.size).toBe(5);
  expect(background?.crop.size).toBe(2);
});

test("adds, replaces and deletes custom icons", async () => {
  await writeCustomIcon("https://removed.com/", ICON);
  await writeCustomIcon("https://changed.com/", "old");
  await writeCustomIcon("https://untouched.com/", ICON);
  const storage = await createStorage();
  await storage.saveCustomIcons([
    { domain: "https://removed.com/", icon: REMOVED_ICON },
    { domain: "https://changed.com/", icon: ICON },
    { domain: "https://new.com/", icon: ICON },
  ]);

  expect(await readCustomIcons()).toEqual([
    { domain: "https://changed.com/", icon: ICON },
    { domain: "https://new.com/", icon: ICON },
    { domain: "https://untouched.com/", icon: ICON },
  ]);
});
