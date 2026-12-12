import { usePanelStyle } from "../features/appearance/usePanelStyle";
import { CentralImage } from "../features/background/CentralImage";
import { BookmarkList } from "../features/bookmarks/BookmarkList";
import { Clock } from "../features/clock/Clock";
import styles from "./HomePanel.module.css";

export function HomePanel() {
  return (
    <div className={styles.container} style={usePanelStyle()}>
      <CentralImage />
      <div className={styles.clockAndBookmarks}>
        <Clock />
        <BookmarkList />
      </div>
    </div>
  );
}
