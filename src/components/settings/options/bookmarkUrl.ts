const END_OF_HOST = /[/:?#]/;

// Returns the host of an address such as "https://site.com/page" or
// "www.site.com". An address without protocol needs something before the domain,
// so "site.com" alone has no host: as a link, it would be a relative path.
function findHost(url: string): string | null {
  const firstDot = url.indexOf(".", 1);
  if (firstDot < 0) return null;

  const pathLength = url.slice(firstDot).search(END_OF_HOST);
  const address =
    pathLength < 0 ? url : url.slice(0, firstDot + pathLength);
  const beforeLastDot = address.slice(0, address.lastIndexOf("."));
  const domainStart = beforeLastDot.search(/[^./@]*$/);
  if (domainStart < 2) return null;

  return address.slice(beforeLastDot.search(/[^/@]*$/));
}

export async function isBookmarkUrl(url: string): Promise<boolean> {
  const host = findHost(url);
  if (!host) return false;

  // The list of domain endings is large and only needed while editing.
  const psl = await import("psl");
  return Boolean(psl.get(host));
}
