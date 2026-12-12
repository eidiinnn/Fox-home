import { getPanelStyle } from "../features/appearance/panelStyle";
import { CentralImage } from "../features/background/CentralImage";
import { BookmarkList } from "../features/bookmarks/BookmarkList";
import { Clock } from "../features/clock/Clock";
import { usePreferences } from "../settings/hooks";
import styles from "./HomePanel.module.css";

export function HomePanel() {
  return (
    <div className={styles.container} style={getPanelStyle(usePreferences())}>
      <CentralImage />
      <div className={styles.clockAndBookmarks}>
        <Clock />
        <BookmarkList />
      </div>
    </div>
  );
}
