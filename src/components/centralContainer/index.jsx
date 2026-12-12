import React from "react";
import BookmarkList from "./parts/bookmark/BookmarkList";
import ClockComponent from "./parts/clockComponent";
import GetImage from "../../image/getImage";
import { useSelector } from "react-redux";
import { colord } from "colord";

import styles from "./centralContainer.module.css";

export default function CentralContainer() {
  const backgroundColor = useSelector((state) => state.backgroundColor);
  const backgroundColorOpacity = useSelector(
    (state) => state.backgroundColorOpacity
  );

  const borderRadius = useSelector((state) => state.borderRadius);
  const textIconColor = useSelector((state) => state.textIconColor);
  const backdropFilterBlur = useSelector((state) => state.backdropFilterBlur);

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
