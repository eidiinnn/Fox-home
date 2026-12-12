import BookmarkList from "./parts/bookmark/BookmarkList";
import ClockComponent from "./parts/clockComponent";
import GetImage from "../../image/getImage";
import { useSettings } from "../../redux/hooks";
import { colord } from "colord";

import styles from "./centralContainer.module.css";

export default function CentralContainer() {
  const backgroundColor = useSettings((state) => state.backgroundColor);
  const backgroundColorOpacity = useSettings(
    (state) => state.backgroundColorOpacity
  );

  const borderRadius = useSettings((state) => state.borderRadius);
  const textIconColor = useSettings((state) => state.textIconColor);
  const backdropFilterBlur = useSettings((state) => state.backdropFilterBlur);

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
