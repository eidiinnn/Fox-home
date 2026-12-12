import { usePreferences, useSettingsDispatch } from "../../settings/hooks";
import { preferencesChanged } from "../../settings/preferencesSlice";
import { OptionItem } from "../../shared/OptionItem";
import { RangeInput } from "../../shared/RangeInput";
import { RANGE_CONTROLS } from "./rangeControls";

export function RangeOptions() {
  const dispatch = useSettingsDispatch();
  const preferences = usePreferences();

  return RANGE_CONTROLS.map(({ title, preference, ...range }) => (
    <OptionItem key={preference} title={title} row compact>
      <RangeInput
        {...range}
        value={preferences[preference]}
        onChange={(value) =>
          dispatch(preferencesChanged({ [preference]: value }))
        }
      />
    </OptionItem>
  ));
}
