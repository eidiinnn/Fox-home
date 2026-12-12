import React from "react";
import { useSelector } from "react-redux";
import { iconsList } from "./iconsList.js";
import styles from "./BookmarkList.module.css";

const BookmarkList = React.memo(function BookmarkList() {
  const bookmarkLinks = useSelector((state) => state.bookmarkLinks);
  const customIcons = useSelector((state) => state.customIcons);
  const textIconColor = useSelector((state) => state.textIconColor);

  function filterUrl(url) {
    if (url === "") return null;
    return url.match(
      /^(?:https?:\/\/)?(?:[^@\\/\n]+@)?(?:www\.)?([^:\\/\n]+)/im
    )[1];
  }

  function getAListedIcon(url) {
    const domain = filterUrl(url);
    const iconsListReturn = iconsList.find((item) => item[0] === domain);
    return !iconsListReturn ? null : iconsListReturn[1];
  }

  function getAIcon(url) {
    if(customIcons && Array.isArray(customIcons)){
      const existCustomIcon = customIcons.find(v => v.domain === url);
      if(existCustomIcon && existCustomIcon.icon !== "noIcon" && existCustomIcon.domain){
        return (
          <div
            className={`${styles.icon} ${styles.customImage}`}
            style={{ backgroundImage: `url("${existCustomIcon.icon}")` }}
          />
        )
      }
    }
    const Icon = getAListedIcon(url);
    const firstLetter = filterUrl(url).slice(0, 1).toUpperCase();
    return !Icon ? (
      <div className={`${styles.icon} ${styles.letter}`}>{firstLetter}</div>
    ) : (
      <Icon />
    );
  }

  return (
    <div className={styles.list}>
      {bookmarkLinks.map((url, index) => {
        if (!filterUrl(url)) return null;
        return (
          <a className={styles.link} key={index} href={url} style={{ "--icon-color": textIconColor || "#fff" }}>
            {getAIcon(url)}
          </a>
        );
      })}
    </div>
  );
});

export default BookmarkList;
