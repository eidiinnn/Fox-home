import { useSettings, useSettingsDispatch } from "../../../redux/hooks";
import { HexColorInput, HexColorPicker } from "react-colorful";

import controls from "./controls.module.css";
import styles from "./colors.module.css";

export default function Colors() {
  const dispatch = useSettingsDispatch();
  const backgroundColor = useSettings((state) => state.backgroundColor);
  const textIconColor = useSettings((state) => state.textIconColor);

  function setColor(
    color: string,
    item: "backgroundColor" | "textIconColor"
  ) {
    dispatch({
      type: "SET_STATE_ITEM",
      item: item,
      value: color,
    });
  }

  return (
    <div className={controls.item}>
      <h1 className={controls.title}>Color</h1>
      <div className={styles.columns}>
        <div className={styles.column}>
          <div className={styles.columnTitle}>Background</div>
          <HexColorPicker
            color={backgroundColor}
            onChange={(color) => setColor(color, "backgroundColor")}
          />

          <div className={styles.hexInput}>
            <HexColorInput
              color={backgroundColor}
              onChange={(color) => setColor(color, "backgroundColor")}
            />
          </div>
        </div>

        <div className={styles.column}>
          <div className={styles.columnTitle}>Icons and Clock</div>
          <HexColorPicker
            color={textIconColor}
            onChange={(color) => setColor(color, "textIconColor")}
          />

          <div className={styles.hexInput}>
            <HexColorInput
              placeholder="Hex Color"
              color={textIconColor}
              onChange={(color) => setColor(color, "textIconColor")}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
