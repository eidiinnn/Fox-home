import Popover from "@mui/material/Popover";
import { useMedia, useSettingsDispatch } from "../../settings/hooks";
import { customIconsChanged } from "../../settings/mediaSlice";
import { FileInput } from "../../shared/FileInput";
import styles from "./CustomIconPopover.module.css";
import { findCustomIcon, removeCustomIcon, setCustomIcon } from "./customIcons";
import { readAsDataUrl } from "./readAsDataUrl";
import { RemoveButton } from "./RemoveButton";

const ACCEPTED_TYPES = ["image/png", "image/jpeg", "image/svg+xml"];

interface CustomIconPopoverProps {
  // The URL being customized and the button that opened the popover.
  target: { url: string; button: HTMLElement } | null;
  onClose: () => void;
}

export function CustomIconPopover({ target, onClose }: CustomIconPopoverProps) {
  const dispatch = useSettingsDispatch();
  const customIcons = useMedia("customIcons");

  async function selectIcon([file]: File[]) {
    if (!file || !target?.url) return;
    if (!ACCEPTED_TYPES.includes(file.type)) {
      alert("You can use only png and jpg image formats.");
      return;
    }

    const icon = await readAsDataUrl(file);
    dispatch(customIconsChanged(setCustomIcon(customIcons, target.url, icon)));
    onClose();
  }

  function removeIcon() {
    if (!target || !findCustomIcon(customIcons, target.url)) return;

    dispatch(customIconsChanged(removeCustomIcon(customIcons, target.url)));
    onClose();
  }

  return (
    <Popover
      open={Boolean(target)}
      anchorEl={target?.button}
      onClose={onClose}
      anchorOrigin={{ vertical: "center", horizontal: "center" }}
      transformOrigin={{ vertical: "top", horizontal: "right" }}
    >
      <div className={styles.popover}>
        <h1 className={styles.title}>Custom icon</h1>
        <div className={styles.content}>
          <FileInput onSelect={selectIcon} />
          <RemoveButton label="Remove the custom icon" onClick={removeIcon} />
        </div>
      </div>
    </Popover>
  );
}
