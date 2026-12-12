import { HexColorInput, HexColorPicker } from "react-colorful";
import { usePreference, useSettingsDispatch } from "../../settings/hooks";
import { preferencesChanged } from "../../settings/preferencesSlice";
import { OptionItem } from "../../shared/OptionItem";
import styles from "./ColorOptions.module.css";

interface ColorOptionProps {
  title: string;
  color: string;
  onChange: (color: string) => void;
}

function ColorOption({ title, color, onChange }: ColorOptionProps) {
  return (
    <div className={styles.column}>
      <div className={styles.columnTitle}>{title}</div>
      <HexColorPicker color={color} onChange={onChange} />
      <div className={styles.hexInput}>
        <HexColorInput
          placeholder="Hex Color"
          color={color}
          onChange={onChange}
        />
      </div>
    </div>
  );
}

export function ColorOptions() {
  const dispatch = useSettingsDispatch();

  return (
    <OptionItem title="Color">
      <div className={styles.columns}>
        <ColorOption
          title="Background"
          color={usePreference("backgroundColor")}
          onChange={(backgroundColor) =>
            dispatch(preferencesChanged({ backgroundColor }))
          }
        />
        <ColorOption
          title="Icons and Clock"
          color={usePreference("textIconColor")}
          onChange={(textIconColor) =>
            dispatch(preferencesChanged({ textIconColor }))
          }
        />
      </div>
    </OptionItem>
  );
}
