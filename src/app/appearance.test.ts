// What the user sees on the page, from the outside: the clock, the image and
// the styles that come from the preferences.
import * as app from "../testing/appPage";
import {
  readBackground,
  resetBrowserData,
  writeBackground,
  writeSettings,
} from "../testing/browserData";

// jsdom has no canvas, so the two packages that draw are replaced.
vi.mock("react-image-file-resizer", () => ({
  default: {
    imageFileResizer: (...args: unknown[]) => {
      const onDone = args[6] as (image: Blob) => void;
      onDone(new Blob(["resized"], { type: "image/resized" }));
    },
  },
}));
vi.mock("react-avatar-editor", async () => {
  const { useImperativeHandle } = await import("react");
  return {
    default: function Editor({ ref }: { ref: React.Ref<unknown> }) {
      useImperativeHandle(ref, () => ({
        getImage: () => ({
          toBlob: (onDone: BlobCallback) =>
            onDone(new Blob(["crop"], { type: "image/cropped" })),
        }),
      }), []);
      return null;
    },
  };
});

beforeEach(() => {
  resetBrowserData();
  app.mockObjectUrls();
});

afterEach(() => {
  app.unfreezeTime();
  vi.restoreAllMocks();
});

test("the clock moves on", async () => {
  app.freezeTime(new Date(2026, 0, 15, 13, 5));
  await app.loadApp();
  expect(app.clockText()).toBe("13:05");

  app.freezeTime(new Date(2026, 0, 15, 13, 6));
  await app.waitFor(() => expect(app.clockText()).toBe("13:06"), {
    timeout: 3000,
  });
});

test("the page still opens with an unknown timezone", async () => {
  writeSettings({ timezone: "Not/AZone" });
  app.freezeTime(new Date(2026, 0, 15, 13, 5));
  await app.loadApp();

  expect(app.clockText()).toBe("13:05");
});

test("the page shows the image of the user, with the chosen blur", async () => {
  writeSettings({ blurLevel: "7.5" });
  await writeBackground(
    new Blob(["full"], { type: "image/full" }),
    new Blob(["crop"], { type: "image/crop" })
  );
  await app.loadApp();

  await app.waitFor(() =>
    expect(app.pageBackground().style.backgroundImage).toContain(
      "blob:image/full"
    )
  );
  expect(
    app.pageBackground().style.getPropertyValue("--background-blur")
  ).toBe("7.5px");
});

test("the sliders and colors change the panel", async () => {
  await app.loadApp();
  app.change(app.slider("Container Opacity"), "0");
  app.change(app.slider("Container Blur"), "0");
  app.change(app.slider("Container Corners"), "12");
  app.change(app.colorInput("Icons and Clock"), "#ff0000");

  const { style } = app.home();
  expect(style.backgroundColor).toBe("rgba(0, 15, 22, 0)");
  expect(style.color).toBe("rgb(255, 0, 0)");
  expect(style.getPropertyValue("--container-blur")).toBe("0px");
  expect(style.getPropertyValue("--radius")).toBe("12px");
});

test("a new image is cropped, shown and stored on save", async () => {
  await app.loadApp();
  await app.waitForDatabase();
  app.chooseBackgroundFile(new File(["x"], "x.png", { type: "image/png" }));
  await app.crop();

  expect(app.centralImage()).toBe("blob:image/cropped");
  expect(app.pageBackground().style.backgroundImage).toContain(
    "blob:image/resized"
  );
  expect(await readBackground()).toBeUndefined();

  app.save();
  await app.waitFor(async () =>
    expect(await readBackground()).toMatchObject({
      image: { type: "image/resized" },
      cropImage: { type: "image/cropped" },
    })
  );
});

test("the address field tells if the address is valid", async () => {
  await app.loadApp();
  const [input] = app.bookmarkInputs();

  app.change(input, "https://example.com/");
  await app.waitFor(() => expect(input.style.outline).toMatch(/#1fe0a2|31, 224/i));
  app.change(input, "nothing");
  await app.waitFor(() => expect(input.style.outline).toMatch(/#e01f5d|224, 31/i));
});

test("the menu opens again, with the changes, when saving fails", async () => {
  const alert = app.mockAlert();
  vi.spyOn(console, "error").mockImplementation(() => {});
  await app.loadApp();
  app.openMenu();
  app.change(app.slider("Background Blur"), "5");
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new Error("full disk");
  });
  app.save();

  await app.waitFor(() => expect(alert).toHaveBeenCalledOnce());
  expect(app.menu()).toBeVisible();
  expect(app.slider("Background Blur")).toHaveValue("5");
});
