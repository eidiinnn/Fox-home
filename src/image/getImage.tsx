import { useSettings } from "../redux/hooks";
import styles from "./getImage.module.css";
import defaultImage from "./defaultImage.jpg";

interface GetImageProps {
  type: "background" | "centralDivImage";
}

export default function GetImage(props: GetImageProps) {
  const imageFromDB = useSettings((state) => state.imagesFromDB);
  const blurLevel = useSettings((state) => state.blurLevel);
  const borderRadius = useSettings((state) => state.borderRadius);

  function selectImage() {
    if (imageFromDB && imageFromDB.image && imageFromDB.cropImage) {
      return {
        background: imageFromDB.image,
        CentralContainerImage: imageFromDB.cropImage,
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
