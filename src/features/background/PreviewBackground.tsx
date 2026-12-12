import { usePreference } from "../../settings/hooks";
import styles from "./PreviewBackground.module.css";
import { useBackground } from "./useBackground";

export function PreviewBackground() {
  const { imageUrl } = useBackground();
  const blur = usePreference("blurLevel");

  return (
    <div
      className={styles.background}
      style={{
        "--image": `url("${imageUrl}")`,
        "--background-blur": `${blur}px`,
      }}
    />
  );
}
