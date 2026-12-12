import { useState } from "react";
import AvatarEditor, { type AvatarEditorRef } from "react-avatar-editor";
import { IoMdAdd, IoMdRemove } from "react-icons/io";
import { Button } from "../../shared/Button";
import { RangeInput } from "../../shared/RangeInput";
import styles from "./CropImage.module.css";

// The shape of the image beside the clock.
const CROP_WIDTH = 300;
const CROP_HEIGHT = 350;
const BORDER = 50;
const OUTSIDE_COLOR: [number, number, number, number] = [0, 0, 0, 0.65];

interface CropImageProps {
  // Without an image nothing is shown, but the zoom and position are kept.
  imageUrl: string | null;
  onCrop: (crop: Blob) => void;
}

export function CropImage({ imageUrl, onCrop }: CropImageProps) {
  const [editor, setEditor] = useState<AvatarEditorRef | null>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);

  if (!imageUrl) return null;

  function crop() {
    editor?.getImage().toBlob((blob) => {
      if (blob) onCrop(blob);
    });
  }

  return (
    <div className={styles.container}>
      <AvatarEditor
        ref={setEditor}
        image={imageUrl}
        width={CROP_WIDTH}
        height={CROP_HEIGHT}
        border={BORDER}
        color={OUTSIDE_COLOR}
        position={position}
        onPositionChange={setPosition}
        scale={zoom}
      />
      <div className={styles.zoom}>
        <IoMdRemove />
        <RangeInput
          min={1}
          max={3}
          step={0.01}
          value={zoom}
          onChange={(value) => setZoom(Number(value))}
        />
        <IoMdAdd />
      </div>
      <Button onClick={crop}>Crop</Button>
    </div>
  );
}
