import { REMOVED_ICON } from "../../settings/types";
import {
  findCustomIcon,
  removeCustomIcon,
  setCustomIcon,
} from "./customIcons";

const A = { domain: "https://a.com/", icon: "data:a" };
const B = { domain: "https://b.com/", icon: "data:b" };
const icons = Object.freeze([Object.freeze(A), Object.freeze(B)]) as (typeof A)[];

test("finds the icon of a URL", () => {
  expect(findCustomIcon(icons, A.domain)).toBe("data:a");
  expect(findCustomIcon(icons, "https://c.com/")).toBeNull();
  expect(findCustomIcon(null, A.domain)).toBeNull();
});

test("adds and replaces icons without touching the old list", () => {
  expect(findCustomIcon(setCustomIcon(icons, A.domain, "new"), A.domain)).toBe(
    "new"
  );
  expect(setCustomIcon(icons, A.domain, "new")).toHaveLength(2);
  expect(setCustomIcon(null, A.domain, "new")).toHaveLength(1);
  expect(icons).toEqual([A, B]);
});

test("marks an icon to be deleted, and hides it", () => {
  const changed = removeCustomIcon(icons, A.domain);

  expect(findCustomIcon(changed, A.domain)).toBeNull();
  expect(changed).toContainEqual({ domain: A.domain, icon: REMOVED_ICON });
  expect(changed).toContainEqual(B);
  expect(icons).toEqual([A, B]);
});

test("ignores the removal of an icon that does not exist", () => {
  expect(removeCustomIcon(icons, "https://c.com/")).toBe(icons);
  expect(removeCustomIcon(null, A.domain)).toBeNull();
});
