import { usePreference, useSettingsDispatch } from "../../settings/hooks";
import { preferencesChanged } from "../../settings/preferencesSlice";
import { OptionItem } from "../../shared/OptionItem";
import { Switch } from "../../shared/Switch";

export function ClockFormatOption() {
  const dispatch = useSettingsDispatch();
  const twelveHours = usePreference("AmPmTimerFormat");

  return (
    <OptionItem title="12-hour clock" row>
      <Switch
        checked={twelveHours}
        onChange={(checked) =>
          dispatch(preferencesChanged({ AmPmTimerFormat: checked }))
        }
      />
    </OptionItem>
  );
}
