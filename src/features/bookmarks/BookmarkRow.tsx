import Button from "@mui/material/Button";
import type { ChangeEvent, CSSProperties } from "react";
import styles from "./BookmarkRow.module.css";
import { isBookmarkUrl } from "./bookmarkUrl";
import { RemoveButton } from "./RemoveButton";

const VALID_COLOR = "#1FE0A2";
const INVALID_COLOR = "#e01f5d";

// Inline, because the styles of MUI are stronger than a class.
const customIconButtonStyle: CSSProperties = {
  width: "160px",
  height: "22px",
  borderRadius: "2px",
  backgroundColor: "var(--control-color)",
  fontFamily: "roboto",
  fontSize: "13.3px",
  fontWeight: "400",
  padding: "0 10px",
  margin: "0 3px",
  textTransform: "none",
};

async function showValidity(input: HTMLInputElement) {
  const url = input.value;
  const isValid = await isBookmarkUrl(url);
  // The user may have typed more while the check was running.
  if (input.value !== url) return;
  input.style.outline = `2px solid ${isValid ? VALID_COLOR : INVALID_COLOR}`;
}

interface BookmarkRowProps {
  url: string;
  onChange: (url: string) => void;
  onCustomizeIcon: (button: HTMLElement) => void;
  onRemove: () => void;
}

export function BookmarkRow(props: BookmarkRowProps) {
  const { url, onChange, onCustomizeIcon, onRemove } = props;

  function handleChange({ target }: ChangeEvent<HTMLInputElement>) {
    onChange(target.value);
    void showValidity(target);
  }

  return (
    <div className={styles.row}>
      <input
        className={styles.url}
        type="url"
        value={url}
        onChange={handleChange}
      />
      <Button
        variant="contained"
        style={customIconButtonStyle}
        onClick={(event) => onCustomizeIcon(event.currentTarget)}
      >
        Custom Icon
      </Button>
      <RemoveButton onClick={onRemove} />
    </div>
  );
}
