import { BookmarkList } from "../../features/bookmarks/BookmarkList";
import ClockComponent from "./parts/clockComponent";
import GetImage from "../../image/getImage";
import { usePreference } from "../../settings/hooks";
import { colord } from "colord";

import styles from "./centralContainer.module.css";

export default function CentralContainer() {
  const backgroundColor = usePreference("backgroundColor");
  const backgroundColorOpacity = usePreference("backgroundColorOpacity");

  const borderRadius = usePreference("borderRadius");
  const textIconColor = usePreference("textIconColor");
  const backdropFilterBlur = usePreference("backdropFilterBlur");

  function getRgbaOrHex() {
    return !backgroundColorOpacity
      ? backgroundColor
      : colord(backgroundColor)
          .alpha(Number(backgroundColorOpacity))
          .toRgbString();
  }

  return (
    <div className={styles.container}
      style={{
        color: textIconColor || "white",
        backgroundColor: getRgbaOrHex(),
        "--container-blur": `${backdropFilterBlur || 10}px`,
        "--radius": `${borderRadius}px`,
      }}
    >
      <GetImage type="centralDivImage" />
      <div className={styles.clockAndBookmarks}>
        <ClockComponent />
        <BookmarkList />
      </div>
    </div>
  );
}
