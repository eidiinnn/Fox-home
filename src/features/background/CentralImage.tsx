import { usePreference } from "../../settings/hooks";
import styles from "./CentralImage.module.css";
import { useBackground } from "./useBackground";

export function CentralImage() {
  const { cropUrl } = useBackground();
  const radius = usePreference("borderRadius");

  return (
    <img
      className={styles.image}
      src={cropUrl}
      style={{ "--radius": `${radius}px` }}
    />
  );
}
