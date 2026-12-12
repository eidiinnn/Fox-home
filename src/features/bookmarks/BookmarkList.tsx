import { memo } from "react";
import { useMedia, usePreference } from "../../settings/hooks";
import { classNames } from "../../shared/classNames";
import { chooseIcon, type BookmarkIcon } from "./bookmarkIcon";
import styles from "./BookmarkList.module.css";

function Icon({ icon }: { icon: BookmarkIcon }) {
  switch (icon.kind) {
    case "custom":
      return (
        <div
          className={classNames(styles.icon, styles.customImage)}
          style={{ backgroundImage: `url("${icon.image}")` }}
        />
      );
    case "known":
      return <icon.Icon />;
    case "letter":
      return (
        <div className={classNames(styles.icon, styles.letter)}>
          {icon.letter}
        </div>
      );
  }
}

// memo: the panel renders again on each move of a slider.
export const BookmarkList = memo(function BookmarkList() {
  const links = usePreference("bookmarkLinks");
  const color = usePreference("textIconColor");
  const customIcons = useMedia("customIcons");

  return (
    <div className={styles.list}>
      {links.map((url, index) => {
        const icon = chooseIcon(url, customIcons);
        if (!icon) return null;

        return (
          <a
            key={index}
            className={styles.link}
            href={url}
            style={{ "--icon-color": color || "#fff" }}
          >
            <Icon icon={icon} />
          </a>
        );
      })}
    </div>
  );
});
