import React from "react";
import { useSelector } from "react-redux";
import styles from "./getImage.module.css";
import defaultImage from "./defaultImage.jpg";

export default function GetImage(props) {
  const imageFromDB = useSelector((state) => state.imagesFromDB);
  const blurLevel = useSelector((state) => state.blurLevel);
  const borderRadius = useSelector((state) => state.borderRadius);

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

  function showImage(type) {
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
      default:
        return null;
    }
  }

  return <>{showImage(props.type)}</>;
}
