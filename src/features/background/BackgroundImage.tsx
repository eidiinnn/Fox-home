import { usePreference } from "../../settings/hooks";
import styles from "./BackgroundImage.module.css";
import { useBackground } from "./useBackground";

export function BackgroundImage() {
  const { imageUrl } = useBackground();
  const blur = usePreference("blurLevel");

  return (
    <div
      className={styles.background}
      style={{
        backgroundImage: `url("${imageUrl}")`,
        "--background-blur": `${blur}px`,
      }}
    />
  );
}
