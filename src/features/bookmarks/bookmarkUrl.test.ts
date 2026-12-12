import { isBookmarkUrl } from "./bookmarkUrl";

// Same answers as version 0.1.18, checked in the browser.
test.each([
  "https://github.com/",
  "www.site.com",
  "https://a.co.uk/x",
  "https://foo.invalidtld",
  "192.168.0.1",
  "teste.com.br",
  "https://user@site.com/a.b",
])("accepts %s", async (url) => {
  expect(await isBookmarkUrl(url)).toBe(true);
});

test.each([
  "",
  "a",
  "github.com",
  "http://localhost:3000",
  "https://co.uk/",
  "https://com.br",
  "https://github.io/",
  "foo.invalidtld",
  "http://x",
  "a b.com",
  "chrome://settings",
  "...",
])("refuses %j", async (url) => {
  expect(await isBookmarkUrl(url)).toBe(false);
});
