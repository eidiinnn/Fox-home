import { usePreference, useSettingsDispatch } from "../../../settings/hooks";
import { preferencesChanged } from "../../../settings/preferencesSlice";
import controls from "./controls.module.css";
import styles from "./ampmformat.module.css";

export default function AmPmFormat() {
  const dispatch = useSettingsDispatch();
  const formatSetting = usePreference("AmPmTimerFormat");

  function AmPmSwitchOnChange() {
    const change = formatSetting === true ? false : true;
    dispatch(preferencesChanged({ AmPmTimerFormat: change }));
  }

  return (
    <div className={`${controls.item} ${controls.row}`}>
      <h1 className={controls.title}>12-hour clock</h1>

      <label className={styles.switch}>
        <input className={styles.input}
          type="checkbox"
          checked={formatSetting}
          onChange={AmPmSwitchOnChange}
        ></input>
        <span className={styles.track}></span>
      </label>
    </div>
  );
}
