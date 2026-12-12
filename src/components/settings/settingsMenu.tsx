import { useState } from "react";
import { usePreference } from "../../settings/hooks";
import type { SettingsService } from "../../settings/settingsService";

import AmPmFormat from "./options/ampmformat";
import BackgroundImage from "./options/image/imageUpload";
import Colors from "./options/colors";
import { BookmarkOptions as Bookmark } from "../../features/bookmarks/BookmarkOptions";
import SupportMe from "./options/supportMe";
import Timezone from "./options/timezone";
import RangeOptions from "./options/rangeOptions";

import Preview from "./preview";

import { IoIosCloseCircle, IoMdCog } from "react-icons/io";

import controls from "./options/controls.module.css";
import styles from "./settingsMenu.module.css";

interface SettingsMenuProps {
  service: SettingsService;
}

export default function SettingsMenu({ service }: SettingsMenuProps) {
  const textIconColor = usePreference("textIconColor");

  function buttonSave() {
    service.save().catch(console.error);
    modalAction();
  }
  function buttonNotSave() {
    service.discard().catch(console.error);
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
            <BackgroundImage onSelect={service.selectBackground} />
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
