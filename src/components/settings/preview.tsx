import CentralContainer from "../centralContainer";

import styles from "./preview.module.css";
import { useSettings } from "../../redux/hooks";
import defaultImage from "../../image/defaultImage.jpg";

export default function Preview() {
  const imageFromDB = useSettings((state) => state.imagesFromDB);
  const blurLevel = useSettings((state) => state.blurLevel);

  function getTheImage() {
    if(imageFromDB && imageFromDB.image && imageFromDB.cropImage){
      return imageFromDB.image;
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
