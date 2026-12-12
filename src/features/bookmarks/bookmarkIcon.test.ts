import { chooseIcon } from "./bookmarkIcon";

const GITHUB = "https://github.com/";

test.each([
  GITHUB,
  "github.com",
  "http://www.github.com/a/b",
  "https://user@github.com:80/",
])("knows the icon of %s", (url) => {
  expect(chooseIcon(url, null)).toMatchObject({ kind: "known" });
});

test.each([
  ["https://example.com/", "E"],
  ["gist.github.com", "G"],
  ["x", "X"],
])("uses the first letter of %s", (url, letter) => {
  expect(chooseIcon(url, [])).toEqual({ kind: "letter", letter });
});

test("prefers the custom icon of that exact URL", () => {
  const icons = [{ domain: GITHUB, icon: "data:," }];

  expect(chooseIcon(GITHUB, icons)).toEqual({ kind: "custom", image: "data:," });
  expect(chooseIcon(`${GITHUB}a`, icons)).toMatchObject({ kind: "known" });
});

test.each(["", "/", "://"])("has no icon for %j", (url) => {
  expect(chooseIcon(url, null)).toBeNull();
});
