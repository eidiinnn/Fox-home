import { useState } from "react";
import AvatarEditor, { type AvatarEditorRef } from "react-avatar-editor";

import { IoMdAdd, IoMdRemove } from "react-icons/io";
import controls from "../controls.module.css";
import styles from "./cropImage.module.css";

interface CropImageProps {
  imageToCrop: string | null;
  onSave: (cropImage: Blob) => void;
}

export default function CropImage(props: CropImageProps) {
  const image = props.imageToCrop;
  const [imageEvent, setImageEvent] = useState<AvatarEditorRef | null>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [scale, setScale] = useState(1);

  if (!image) return null;

  function onClickButton() {
    if (!imageEvent) return;
    const canvas = imageEvent.getImage().toDataURL();
    fetch(canvas)
      .then((res) => res.blob())
      .then((blob) => props.onSave(blob));
  }

  return (
    <div className={styles.container}>
      <AvatarEditor
        image={image}
        width={300}
        height={350}
        border={50}
        position={position}
        onPositionChange={setPosition}
        color={[0, 0, 0, 0.65]}
        scale={scale}
        rotate={0}
        ref={setImageEvent}
      />

      <div className={styles.zoom}>
        <IoMdRemove />
        <input className={controls.range}
          type="range"
          min="1"
          max="3"
          step="0.01"
          value={scale}
          onChange={(e) => setScale(Number(e.target.value))}
        />
        <IoMdAdd />
      </div>
      <button className={controls.button} onClick={onClickButton}>Crop</button>
    </div>
  );
}
