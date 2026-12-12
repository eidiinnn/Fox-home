import { usePreference } from "../../settings/hooks";
import { getPanelStyle } from "./panelStyle";

// Reads only what it uses, so other preferences do not render the panel again.
export function usePanelStyle() {
  return getPanelStyle({
    textIconColor: usePreference("textIconColor"),
    backgroundColor: usePreference("backgroundColor"),
    backgroundColorOpacity: usePreference("backgroundColorOpacity"),
    backdropFilterBlur: usePreference("backdropFilterBlur"),
    borderRadius: usePreference("borderRadius"),
  });
}
