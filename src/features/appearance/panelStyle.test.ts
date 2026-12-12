import { DEFAULT_PREFERENCES } from "../../settings/defaultPreferences";
import { getPanelStyle } from "./panelStyle";

test("turns the preferences into styles", () => {
  expect(getPanelStyle(DEFAULT_PREFERENCES)).toEqual({
    color: "#96b1b0",
    backgroundColor: "rgba(0, 15, 22, 0.1)",
    "--container-blur": "25px",
    "--radius": "50px",
  });
});

test("is transparent and sharp when the sliders are at zero", () => {
  expect(
    getPanelStyle({
      ...DEFAULT_PREFERENCES,
      backgroundColorOpacity: "0",
      backdropFilterBlur: "0",
    })
  ).toMatchObject({
    backgroundColor: "rgba(0, 15, 22, 0)",
    "--container-blur": "0px",
  });
});
