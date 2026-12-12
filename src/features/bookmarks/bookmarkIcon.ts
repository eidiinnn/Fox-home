import type { IconType } from "react-icons";
import type { CustomIcon } from "../../settings/types";
import { findCustomIcon } from "./customIcons";
import { KNOWN_ICONS } from "./knownIcons";

export type BookmarkIcon =
  | { kind: "custom"; image: string }
  | { kind: "known"; Icon: IconType }
  | { kind: "letter"; letter: string };

// Skips the protocol, the user and "www.".
const DOMAIN =
  /^(?:https?:\/\/)?(?:[^@\\/\n]+@)?(?:www\.)?([^:\\/\n]+)/im;

// Returns null when there is nothing to show, such as for an empty address.
export function chooseIcon(
  url: string,
  customIcons: CustomIcon[] | null
): BookmarkIcon | null {
  const domain = url.match(DOMAIN)?.[1];
  if (!domain) return null;

  const image = findCustomIcon(customIcons, url);
  if (image) return { kind: "custom", image };

  const Icon = KNOWN_ICONS.get(domain);
  if (Icon) return { kind: "known", Icon };

  return { kind: "letter", letter: domain.charAt(0).toUpperCase() };
}
