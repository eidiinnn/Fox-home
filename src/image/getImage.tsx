import { useMedia, usePreference } from "../settings/hooks";
import styles from "./getImage.module.css";
import defaultImage from "./defaultImage.jpg";

interface GetImageProps {
  type: "background" | "centralDivImage";
}

export default function GetImage(props: GetImageProps) {
  const imageFromDB = useMedia("background");
  const blurLevel = usePreference("blurLevel");
  const borderRadius = usePreference("borderRadius");

  function selectImage() {
    if (imageFromDB && imageFromDB.imageUrl && imageFromDB.cropUrl) {
      return {
        background: imageFromDB.imageUrl,
        CentralContainerImage: imageFromDB.cropUrl,
      };
    } else {
      return {
        background: defaultImage,
        CentralContainerImage: defaultImage,
      };
    }
  }

  function showImage(type: GetImageProps["type"]) {
    const image = selectImage();

    switch (type) {
      case "centralDivImage":
        return (
          <img className={styles.centralImage}
            src={image.CentralContainerImage}
            style={{ "--radius": `${borderRadius}px` }}
          />
        );
      case "background":
        return (
          <div className={styles.background} style={{ backgroundImage: `url("${image.background}")`, "--background-blur": `${blurLevel}px` }} />
        );
    }
  }

  return <>{showImage(props.type)}</>;
}
