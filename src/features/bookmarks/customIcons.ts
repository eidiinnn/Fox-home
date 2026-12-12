import { REMOVED_ICON, type CustomIcon } from "../../settings/types";

type CustomIcons = CustomIcon[] | null;

export function findCustomIcon(icons: CustomIcons, url: string) {
  const found = icons?.find(({ domain }) => domain === url);
  return found && found.icon !== REMOVED_ICON ? found.icon : null;
}

export function setCustomIcon(
  icons: CustomIcons,
  url: string,
  icon: string
): CustomIcon[] {
  const others = (icons ?? []).filter(({ domain }) => domain !== url);
  return [...others, { domain: url, icon }];
}

// The icon is only marked here. The storage deletes it on save.
export function removeCustomIcon(icons: CustomIcons, url: string): CustomIcons {
  return findCustomIcon(icons, url)
    ? setCustomIcon(icons, url, REMOVED_ICON)
    : icons;
}
