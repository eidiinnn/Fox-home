// Behavior of version 0.1.18, seen from outside the app. These expectations
// must not change during the refactor (spec 002, CA-06).
import { createHash } from "crypto";
import {
  DEFAULT_SETTINGS,
  readCustomIcons,
  readSettings,
  resetBrowserData,
  writeBackground,
  writeCustomIcon,
  writeSettings,
} from "../testing/browserData";
import * as app from "../testing/appPage";

const ICON = "data:image/png;base64,aWNvbg==";
const GITHUB = "https://github.com/";
const pngFile = () => new File(["icon"], "icon.png", { type: "image/png" });

beforeEach(() => {
  resetBrowserData();
  app.mockObjectUrls();
});

describe("first use (RF-02)", () => {
  test("uses and stores the default settings", async () => {
    await app.loadApp();

    expect(readSettings()).toEqual(DEFAULT_SETTINGS);
    expect(app.bookmarkUrls()).toEqual(DEFAULT_SETTINGS.bookmarkLinks);
    expect(app.centralImage()).toContain("defaultImage");
    expect(app.slider("Container Corners")).toHaveValue("50");
    expect(app.slider("Background Blur")).toHaveValue("2");
    expect(app.slider("Container Opacity")).toHaveValue("0.1");
    expect(app.slider("Container Blur")).toHaveValue("25");
  });
});

describe("saved data (RF-01, RF-08)", () => {
  test("applies the saved settings on the first render", async () => {
    writeSettings({
      bookmarkLinks: ["https://example.com/"],
      AmPmTimerFormat: true,
      blurLevel: "7.5",
      borderRadius: "0",
      timezone: "Asia/Tokyo",
      customImage: true,
    });
    await app.loadApp();

    expect(app.bookmarkUrls()).toEqual(["https://example.com/"]);
    expect(app.clockSwitch()).toBeChecked();
    expect(app.slider("Background Blur")).toHaveValue("7.5");
    expect(app.slider("Container Corners")).toHaveValue("0");
    expect(app.timezoneSelect()).toHaveValue("Asia/Tokyo");
  });

  test("loads the saved image", async () => {
    await writeBackground(
      new Blob(["full"], { type: "image/full" }),
      new Blob(["crop"], { type: "image/crop" })
    );
    await app.loadApp();

    await app.waitFor(() =>
      expect(app.centralImage()).toBe("blob:image/crop")
    );
  });

  test("loads the saved custom icons", async () => {
    await writeCustomIcon(GITHUB, ICON);
    await app.loadApp();

    await app.waitFor(() => expect(app.bookmarkIcon(GITHUB)).toBe("custom"));
  });
});

describe("save and discard (RF-03)", () => {
  test("opens and closes the menu", async () => {
    await app.loadApp();
    expect(app.menu()).not.toBeVisible();
    app.openMenu();
    expect(app.menu()).toBeVisible();
    app.discard();
    expect(app.menu()).not.toBeVisible();
    app.openMenu();
    app.save();
    expect(app.menu()).not.toBeVisible();
  });

  test("shows changes at once but stores them only when saving", async () => {
    await app.loadApp();
    app.change(app.slider("Background Blur"), "5");
    app.change(app.bookmarkInputs()[0], "https://example.com/");

    expect(app.bookmarkUrls()[0]).toBe("https://example.com/");
    expect(app.bookmarkUrls(app.preview())[0]).toBe("https://example.com/");
    expect(readSettings()).toEqual(DEFAULT_SETTINGS);

    app.save();
    expect(readSettings()).toEqual({
      ...DEFAULT_SETTINGS,
      bookmarkLinks: [
        "https://example.com/",
        ...DEFAULT_SETTINGS.bookmarkLinks.slice(1),
      ],
      blurLevel: "5",
      customIcons: null,
    });

    await app.loadApp();
    expect(app.slider("Background Blur")).toHaveValue("5");
    expect(app.bookmarkUrls()[0]).toBe("https://example.com/");
  });

  test("goes back to the saved settings when discarding", async () => {
    await app.loadApp();
    app.change(app.slider("Container Opacity"), "0");
    app.change(app.colorInput("Background"), "#ff0000");
    app.discard();

    expect(app.slider("Container Opacity")).toHaveValue("0.1");
    expect(app.colorInput("Background").value.toLowerCase()).toContain(
      "000f16"
    );
    expect(readSettings()).toEqual(DEFAULT_SETTINGS);
  });

  test("keeps the extreme value of a slider", async () => {
    await app.loadApp();
    app.change(app.slider("Container Opacity"), "0");
    app.save();
    await app.loadApp();

    expect(app.slider("Container Opacity")).toHaveValue("0");
  });
});

describe("clock (RF-04)", () => {
  afterEach(app.unfreezeTime);

  test.each([
    ["midnight", 0, 5, "00:05", "12:05 AM"],
    ["morning", 9, 30, "09:30", "09:30 AM"],
    ["noon", 12, 0, "12:00", "12:00 PM"],
    ["afternoon", 13, 5, "13:05", "01:05 PM"],
  ])("shows %s in both formats", async (_, hour, minute, full, half) => {
    app.freezeTime(new Date(2026, 0, 15, hour, minute));
    await app.loadApp();

    expect(app.clockText()).toBe(full);
    app.click(app.clockSwitch());
    expect(app.clockText()).toBe(half);
  });

  test("uses the chosen timezone, and the local one for Auto", async () => {
    app.freezeTime(new Date(2026, 0, 15, 13, 5));
    await app.loadApp();
    app.change(app.timezoneSelect(), "Asia/Tokyo");
    const tokyo = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Tokyo",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date());

    expect(app.clockText()).toBe(tokyo);
    app.change(app.timezoneSelect(), "");
    expect(app.clockText()).toBe("13:05");
  });

  test("offers the same timezones in the same order", async () => {
    await app.loadApp();
    const options = [...app.timezoneSelect().options];

    expect(options).toHaveLength(592);
    expect(options[0]).toHaveTextContent("Auto");
    const list = options.map((o) => `${o.value}=${o.textContent}`).join("\n");
    expect(createHash("sha256").update(list).digest("hex")).toBe(
      "0924f7ef12540ceb94d75edefa6e0c193e66c23779f27da0ed78ab5a90d93fc5"
    );
  });
});

describe("bookmarks (RF-05)", () => {
  test("allows up to 6 links and hides the empty ones", async () => {
    writeSettings({ bookmarkLinks: [GITHUB] });
    await app.loadApp();
    for (let total = 1; total < 6; total++) {
      app.click(app.addBookmarkButton()!);
    }

    expect(app.bookmarkInputs()).toHaveLength(6);
    expect(app.addBookmarkButton()).toBeNull();
    expect(app.bookmarkUrls()).toEqual([GITHUB]);
  });

  test("picks the icon by domain, or the first letter", async () => {
    writeSettings({
      bookmarkLinks: [
        "https://www.reddit.com/r/all",
        "https://mail.google.com/",
        "https://example.com/",
        "www.site.com",
      ],
    });
    await app.loadApp();

    expect(app.bookmarkIcon("https://www.reddit.com/r/all")).toBe("known");
    expect(app.bookmarkIcon("https://mail.google.com/")).toBe("known");
    expect(app.bookmarkIcon("https://example.com/")).toBe("letter:E");
    expect(app.bookmarkIcon("www.site.com")).toBe("letter:S");
  });

  test("stores a custom icon only when saving", async () => {
    await app.loadApp();
    await app.waitForDatabase();
    app.openIconPopover(1);
    app.chooseIconFile(pngFile());

    await app.waitFor(() => expect(app.bookmarkIcon(GITHUB)).toBe("custom"));
    expect(await readCustomIcons()).toEqual([]);

    app.save();
    await app.waitFor(async () =>
      expect(await readCustomIcons()).toEqual([{ domain: GITHUB, icon: ICON }])
    );
  });

  test("refuses other file formats", async () => {
    const alert = app.mockAlert();
    await app.loadApp();
    app.openIconPopover(1);
    app.chooseIconFile(new File(["x"], "x.gif", { type: "image/gif" }));

    await app.waitFor(() =>
      expect(alert).toHaveBeenCalledWith(
        "You can use only png and jpg image formats."
      )
    );
    expect(app.bookmarkIcon(GITHUB)).toBe("known");
  });

  test("removes a custom icon", async () => {
    await writeCustomIcon(GITHUB, ICON);
    await app.loadApp();
    await app.waitFor(() => expect(app.bookmarkIcon(GITHUB)).toBe("custom"));
    app.openIconPopover(1);
    app.removeCustomIcon();

    expect(app.bookmarkIcon(GITHUB)).toBe("known");
    expect(await readCustomIcons()).toHaveLength(1);
    app.save();
    await app.waitFor(async () => expect(await readCustomIcons()).toEqual([]));
  });

  test("removes a bookmark and its custom icon", async () => {
    await writeCustomIcon(GITHUB, ICON);
    await app.loadApp();
    await app.waitFor(() => expect(app.bookmarkIcon(GITHUB)).toBe("custom"));
    app.removeBookmark(1);

    expect(app.bookmarkUrls()).not.toContain(GITHUB);
    app.save();
    await app.waitFor(async () => expect(await readCustomIcons()).toEqual([]));
  });

  test("brings the custom icon back when discarding", async () => {
    await writeCustomIcon(GITHUB, ICON);
    await app.loadApp();
    await app.waitFor(() => expect(app.bookmarkIcon(GITHUB)).toBe("custom"));
    app.removeBookmark(1);
    app.discard();

    await app.waitFor(() => expect(app.bookmarkIcon(GITHUB)).toBe("custom"));
  });
});
