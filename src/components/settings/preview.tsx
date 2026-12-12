import CentralContainer from "../centralContainer";

import styles from "./preview.module.css";
import { useMedia, usePreference } from "../../settings/hooks";
import defaultImage from "../../image/defaultImage.jpg";

export default function Preview() {
  const imageFromDB = useMedia("background");
  const blurLevel = usePreference("blurLevel");

  function getTheImage() {
    if(imageFromDB && imageFromDB.imageUrl && imageFromDB.cropUrl){
      return imageFromDB.imageUrl;
    } else {
      return defaultImage 
    }
  }

  return (
    <div className={styles.preview}>
      <div className={styles.background}
        style={{
          "--image": `url("${getTheImage()}")`,
          "--background-blur": `${blurLevel}px`,
        }}
      />
      <CentralContainer />
    </div>
  );
}
