import { memo } from "react";
import { useSettings } from "../../../../redux/hooks";
import { iconsList } from "./iconsList";
import styles from "./BookmarkList.module.css";

const BookmarkList = memo(function BookmarkList() {
  const bookmarkLinks = useSettings((state) => state.bookmarkLinks);
  const customIcons = useSettings((state) => state.customIcons);
  const textIconColor = useSettings((state) => state.textIconColor);

  function filterUrl(url: string) {
    const match = url.match(
      /^(?:https?:\/\/)?(?:[^@\\/\n]+@)?(?:www\.)?([^:\\/\n]+)/im
    );
    return match?.[1] ?? null;
  }

  function getAListedIcon(domain: string) {
    const iconsListReturn = iconsList.find((item) => item[0] === domain);
    return !iconsListReturn ? null : iconsListReturn[1];
  }

  function getAIcon(url: string, domain: string) {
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
    const Icon = getAListedIcon(domain);
    const firstLetter = domain.slice(0, 1).toUpperCase();
    return !Icon ? (
      <div className={`${styles.icon} ${styles.letter}`}>{firstLetter}</div>
    ) : (
      <Icon />
    );
  }

  return (
    <div className={styles.list}>
      {bookmarkLinks.map((url, index) => {
        const domain = filterUrl(url);
        if (!domain) return null;
        return (
          <a className={styles.link} key={index} href={url} style={{ "--icon-color": textIconColor || "#fff" }}>
            {getAIcon(url, domain)}
          </a>
        );
      })}
    </div>
  );
});

export default BookmarkList;
