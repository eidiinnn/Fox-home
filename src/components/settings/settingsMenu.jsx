import React from "react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import AmPmFormat from "./options/ampmformat";
import BackgroundImage from "./options/image/imageUpload";
import Colors from "./options/colors";
import Bookmark from "./options/bookmark";
import SupportMe from "./options/supportMe";
import Timezone from "./options/timezone";
import RangeOptions from "./options/rangeOptions";

import Preview from "./preview";

import { IoIosCloseCircle, IoMdCog } from "react-icons/io";

import controls from "./options/controls.module.css";
import styles from "./settingsMenu.module.css";

export default function SettingsMenu() {
  const dispatch = useDispatch();
  const textIconColor = useSelector((state) => state.textIconColor);

  function buttonSave() {
    dispatch({ type: "SAVE_SETTINGS" });
    modalAction();
  }
  function buttonNotSave() {
    dispatch({ type: "DISCARD_SETTINGS" });
    modalAction();
  }

  const [modalShow, setModalShow] = useState(false);
  function modalAction() {
    setModalShow(!modalShow);
  }

  return (
    <>
      <div className={`${styles.overlay} ${modalShow ? styles.open : ""}`}>
        <div className={styles.panel}>
          <div className={styles.options}>
            <BackgroundImage />
            <Timezone />
            <RangeOptions />
            <Colors />
            <AmPmFormat />
            <Bookmark />
          </div>

          <div className={styles.footer}>
            <div className={`${controls.item} ${controls.row} ${controls.noMargin}`}>
              <button className={controls.button} value="Save" onClick={buttonSave}>
                Save
              </button>
              <SupportMe />
            </div>
            <div className={styles.closeIcon}>
              <IoIosCloseCircle onClick={buttonNotSave} />
            </div>
          </div>
        </div>
        <Preview />
      </div>

      <div className={styles.openIcon} style={{ "--icon-color": textIconColor || undefined }}>
        <IoMdCog onClick={modalAction} />
      </div>
    </>
  );
}
