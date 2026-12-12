import { useState } from "react";
import { IoIosCloseCircle, IoMdCog } from "react-icons/io";
import { ColorOptions } from "../features/appearance/ColorOptions";
import { RangeOptions } from "../features/appearance/RangeOptions";
import { BackgroundOptions } from "../features/background/BackgroundOptions";
import { BookmarkOptions } from "../features/bookmarks/BookmarkOptions";
import { ClockFormatOption } from "../features/clock/ClockFormatOption";
import { TimezoneOption } from "../features/clock/TimezoneOption";
import { usePreference } from "../settings/hooks";
import type { BackgroundFiles } from "../settings/types";
import { Button } from "../shared/Button";
import { classNames } from "../shared/classNames";
import { Preview } from "./Preview";
import styles from "./SettingsMenu.module.css";
import { SupportLink } from "./SupportLink";

interface SettingsMenuProps {
  onSelectBackground: (files: BackgroundFiles) => void;
  onSave: () => Promise<void>;
  onDiscard: () => void;
}

export function SettingsMenu(props: SettingsMenuProps) {
  const { onSelectBackground, onSave, onDiscard } = props;
  const iconColor = usePreference("textIconColor");
  const [isOpen, setIsOpen] = useState(false);

  async function save() {
    setIsOpen(false);
    try {
      await onSave();
    } catch (error) {
      console.error(error);
      setIsOpen(true);
      alert("Your settings could not be saved. Please try again.");
    }
  }

  function discard() {
    onDiscard();
    setIsOpen(false);
  }

  return (
    <>
      <div className={classNames(styles.overlay, isOpen && styles.open)}>
        <div className={styles.panel}>
          <div className={styles.options}>
            <BackgroundOptions onSelect={onSelectBackground} />
            <TimezoneOption />
            <RangeOptions />
            <ColorOptions />
            <ClockFormatOption />
            <BookmarkOptions />
          </div>
          <div className={styles.footer}>
            <div className={styles.actions}>
              <Button onClick={save}>Save</Button>
              <SupportLink />
            </div>
            <div className={styles.closeIcon}>
              <IoIosCloseCircle onClick={discard} />
            </div>
          </div>
        </div>
        <Preview />
      </div>

      <div
        className={styles.openIcon}
        style={{ "--icon-color": iconColor || undefined }}
      >
        <IoMdCog onClick={() => setIsOpen(true)} />
      </div>
    </>
  );
}
