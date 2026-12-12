import { colord } from "colord";
import type { CSSProperties } from "react";
import type { Preferences, RangeValue } from "../../settings/types";

const DEFAULT_TEXT_COLOR = "white";
const DEFAULT_BLUR = 10;

// An empty opacity means a solid color. The "0" of the slider is not empty.
function withOpacity(color: string, opacity: RangeValue) {
  return opacity ? colord(color).alpha(Number(opacity)).toRgbString() : color;
}

type PanelPreferences = Pick<
  Preferences,
  | "textIconColor"
  | "backgroundColor"
  | "backgroundColorOpacity"
  | "backdropFilterBlur"
  | "borderRadius"
>;

export function getPanelStyle(preferences: PanelPreferences): CSSProperties {
  return {
    color: preferences.textIconColor || DEFAULT_TEXT_COLOR,
    backgroundColor: withOpacity(
      preferences.backgroundColor,
      preferences.backgroundColorOpacity
    ),
    "--container-blur": `${preferences.backdropFilterBlur || DEFAULT_BLUR}px`,
    "--radius": `${preferences.borderRadius}px`,
  };
}
