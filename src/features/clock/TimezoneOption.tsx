import { usePreference, useSettingsDispatch } from "../../settings/hooks";
import { preferencesChanged } from "../../settings/preferencesSlice";
import { OptionItem } from "../../shared/OptionItem";
import styles from "./TimezoneOption.module.css";
import { TIMEZONES } from "./timezones";

export function TimezoneOption() {
  const dispatch = useSettingsDispatch();
  const timezone = usePreference("timezone");

  return (
    <OptionItem title="Timezone">
      <div>
        <select
          className={styles.select}
          value={timezone}
          onChange={(event) =>
            dispatch(preferencesChanged({ timezone: event.target.value }))
          }
        >
          <option value="">Auto</option>
          {TIMEZONES.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </div>
    </OptionItem>
  );
}
