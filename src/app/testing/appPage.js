// The only place that knows how the app is loaded and where things are on the
// page. A refactor may change this file, but never the expectations in the tests.
import { act, fireEvent, within, waitFor } from "@testing-library/react";
import { vi } from "vitest";

let root;
vi.doMock("react-dom/client", async (importOriginal) => {
  const client = await importOriginal();
  return {
    ...client,
    createRoot: (element) => (root = client.createRoot(element)),
  };
});

// Every load gets a fresh copy of the app modules, like a new tab.
export async function loadApp() {
  if (root) act(() => root.unmount());
  document.body.innerHTML = '<div id="root"></div>';
  vi.resetModules();
  await act(async () => {
    await import("../../index");
  });
}

// Nothing on the page tells when IndexedDB has finished loading and had no data.
export const waitForDatabase = () =>
  act(() => new Promise((resolve) => setTimeout(resolve, 100)));

// Freezes only the date; timers keep running.
export const freezeTime = (date) => vi.setSystemTime(date);
export const unfreezeTime = () => vi.useRealTimers();

export function mockAlert() {
  return vi.spyOn(window, "alert").mockImplementation(() => {});
}

// Makes the URL of a Blob predictable: "blob:" followed by its type.
export function mockObjectUrls() {
  URL.createObjectURL = (blob) => `blob:${blob.type}`;
  URL.revokeObjectURL = () => {};
}

function regions() {
  const [menu, gear, home] =
    document.getElementById("root").lastElementChild.children;
  const [panel, preview] = menu.children;
  const [options, footer] = panel.children;
  return { menu, gear, home, preview, options, footer };
}

export const menu = () => regions().menu;
export const home = () => regions().home;
export const preview = () => regions().preview;

export const clockText = (area = home()) =>
  area.querySelector("time").textContent;
export const centralImage = (area = home()) =>
  area.querySelector("img").getAttribute("src");
export const bookmarks = (area = home()) => [...area.querySelectorAll("a")];
export const bookmarkUrls = (area = home()) =>
  bookmarks(area).map((link) => link.getAttribute("href"));

// "letter:X", "known" (icon from the list) or "custom" (image of the user).
export function bookmarkIcon(url, area = home()) {
  const link = bookmarks(area).find((a) => a.getAttribute("href") === url);
  if (link.querySelector("svg")) return "known";
  return link.textContent ? `letter:${link.textContent}` : "custom";
}

export const openMenu = () =>
  fireEvent.click(regions().gear.querySelector("svg"));
export const save = () =>
  fireEvent.click(within(regions().footer).getByText("Save"));
export const discard = () =>
  fireEvent.click(regions().footer.lastElementChild.querySelector("svg"));

export const clockSwitch = () =>
  within(regions().options).getByRole("checkbox", { hidden: true });
export const timezoneSelect = () =>
  within(regions().options).getByRole("combobox", { hidden: true });
export const slider = (title) =>
  within(regions().options).getByText(title).parentElement.querySelector("input");
export const colorInput = (title) =>
  within(regions().options)
    .getByText(title)
    .parentElement.querySelector("input");

export const click = (element) => fireEvent.click(element);
export const change = (element, value) =>
  fireEvent.change(element, { target: { value } });

export const bookmarkInputs = () => [
  ...regions().options.querySelectorAll('input[type="url"]'),
];
export const addBookmarkButton = () =>
  within(regions().options).queryByText("Add");
export const removeBookmark = (index) =>
  fireEvent.click(bookmarkInputs()[index].parentElement.lastElementChild);

export function openIconPopover(index) {
  fireEvent.click(
    within(bookmarkInputs()[index].parentElement).getByText("Custom Icon")
  );
}
const popover = () => within(document.getElementById("propoover"));
export function chooseIconFile(file) {
  const input = document
    .getElementById("propoover")
    .querySelector('input[type="file"]');
  fireEvent.change(input, { target: { files: [file] } });
}
export const removeCustomIcon = () =>
  fireEvent.click(popover().getByText("Remove the custom icon"));

export { waitFor };
