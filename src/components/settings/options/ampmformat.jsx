import React from "react";
import { useSelector, useDispatch } from "react-redux";
import controls from "./controls.module.css";
import styles from "./ampmformat.module.css";

export default function AmPmFormat() {
  const dispatch = useDispatch();
  const formatSetting = useSelector((state) => state.AmPmTimerFormat);

  function AmPmSwitchOnChange() {
    const change = formatSetting === true ? false : true;
    dispatch({
      type: "SET_STATE_ITEM",
      item: "AmPmTimerFormat",
      value: change,
    });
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
