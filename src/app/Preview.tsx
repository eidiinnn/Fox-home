import { PreviewBackground } from "../features/background/PreviewBackground";
import { HomePanel } from "./HomePanel";
import styles from "./Preview.module.css";

export function Preview() {
  return (
    <div className={styles.preview}>
      <PreviewBackground />
      <HomePanel />
    </div>
  );
}
