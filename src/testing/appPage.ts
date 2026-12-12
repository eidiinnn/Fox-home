// The only place that knows how the app is loaded and where things are on the
// page. A refactor may change this file, but never the expectations in the tests.
import { act, fireEvent, within, waitFor } from "@testing-library/react";
import type { Root } from "react-dom/client";
import { vi } from "vitest";

let root: Root | undefined;
vi.doMock("react-dom/client", async (importOriginal) => {
  const client = await importOriginal<typeof import("react-dom/client")>();
  return {
    ...client,
    createRoot: (element: HTMLElement) => (root = client.createRoot(element)),
  };
});

// Every load gets a fresh copy of the app modules, like a new tab.
export async function loadApp() {
  act(() => root?.unmount());
  document.body.innerHTML = '<div id="root"></div>';
  vi.resetModules();
  await act(async () => {
    await import("../index");
  });
}

// Nothing on the page tells when IndexedDB has finished loading and had no data.
export const waitForDatabase = () =>
  act(() => new Promise<void>((resolve) => setTimeout(resolve, 100)));

// Freezes only the date; timers keep running.
export const freezeTime = (date: Date) => vi.setSystemTime(date);
export const unfreezeTime = () => vi.useRealTimers();

export function mockAlert() {
  return vi.spyOn(window, "alert").mockImplementation(() => {});
}

// Makes the URL of a Blob predictable: "blob:" followed by its type.
export function mockObjectUrls() {
  URL.createObjectURL = (blob) => `blob:${(blob as Blob).type}`;
  URL.revokeObjectURL = () => {};
}

function find<T extends Element = HTMLElement>(area: Element, selector: string) {
  const element = area.querySelector<T>(selector);
  if (!element) throw new Error(`There is no "${selector}" on the page`);
  return element;
}

function childrenOf(element: Element) {
  return [...element.children] as HTMLElement[];
}

function regions() {
  const page = find(document.body, "#root > :last-child");
  const [menu, gear, home] = childrenOf(page);
  const [panel, preview] = childrenOf(menu);
  const [options, footer] = childrenOf(panel);
  return { menu, gear, home, preview, options, footer };
}

export const menu = () => regions().menu;
export const home = () => regions().home;
export const preview = () => regions().preview;

export const pageBackground = () =>
  find(document.body, "#root > :first-child");

export const clockText = (area = home()) => find(area, "time").textContent;
export const centralImage = (area = home()) =>
  find(area, "img").getAttribute("src");
export const bookmarks = (area = home()) => [...area.querySelectorAll("a")];
export const bookmarkUrls = (area = home()) =>
  bookmarks(area).map((link) => link.getAttribute("href"));

// "letter:X", "known" (icon from the list) or "custom" (image of the user).
export function bookmarkIcon(url: string, area = home()) {
  const link = bookmarks(area).find((a) => a.getAttribute("href") === url);
  if (!link) throw new Error(`There is no bookmark for ${url}`);
  if (link.querySelector("svg")) return "known";
  return link.textContent ? `letter:${link.textContent}` : "custom";
}

export const click = (element: Element) => fireEvent.click(element);
export const change = (element: Element, value: string) =>
  fireEvent.change(element, { target: { value } });

export const openMenu = () => click(find(regions().gear, "svg"));
export const save = () => click(within(regions().footer).getByText("Save"));
export const discard = () =>
  click(find(regions().footer, ":scope > :last-child svg"));

const options = () => within(regions().options);
const inputUnder = (title: string) =>
  find<HTMLInputElement>(options().getByText(title).parentElement!, "input");

export const clockSwitch = () =>
  options().getByRole("checkbox", { hidden: true });
export const timezoneSelect = () =>
  options().getByRole<HTMLSelectElement>("combobox", { hidden: true });
export const slider = inputUnder;
export const colorInput = inputUnder;

export const chooseBackgroundFile = (file: File) =>
  fireEvent.change(find(regions().options, 'input[type="file"]'), {
    target: { files: [file] },
  });
export const crop = async () => click(await options().findByText("Crop"));

export const bookmarkInputs = () => [
  ...regions().options.querySelectorAll<HTMLInputElement>('input[type="url"]'),
];
const bookmarkRow = (index: number) => bookmarkInputs()[index].parentElement!;
export const addBookmarkButton = () => options().queryByText("Add");
export const removeBookmark = (index: number) =>
  click(find(bookmarkRow(index), ":scope > :last-child"));

export const openIconPopover = (index: number) =>
  click(within(bookmarkRow(index)).getByText("Custom Icon"));
const popover = () => find(document.body, ".MuiPopover-root");
export const chooseIconFile = (file: File) =>
  fireEvent.change(find(popover(), 'input[type="file"]'), {
    target: { files: [file] },
  });
export const removeCustomIcon = () =>
  click(within(popover()).getByText("Remove the custom icon"));

export { waitFor };
