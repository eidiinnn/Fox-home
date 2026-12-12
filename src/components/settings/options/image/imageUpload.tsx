import { useRef, useState, type ChangeEvent } from "react";
import CropImage from "./cropImage";
import Resizer from "react-image-file-resizer";
import type { BackgroundFiles } from "../../../../settings/types";
import controls from "../controls.module.css";

function resizeFile(file: Blob): Promise<Blob> {
  return new Promise((resolve, reject) => {
    Resizer.imageFileResizer(
      file,
      1280,
      720,
      "PNG",
      50,
      0,
      (result) => {
        if (result instanceof Blob) resolve(result);
        else reject(new Error("The image could not be resized"));
      },
      "blob"
    );
  });
}

interface BackgroundImageProps {
  onSelect: (files: BackgroundFiles) => void;
}

export default function BackgroundImage({ onSelect }: BackgroundImageProps) {
  const [image, setImage] = useState<Blob | null>(null);
  const uploadInput = useRef<HTMLInputElement>(null);

  async function imageUploadOnDone(event: ChangeEvent<HTMLInputElement>) {
    const blobImage = new Blob([...(event.target.files ?? [])], { type: "image/png" });
    const resizedImage = await resizeFile(blobImage);
    setImage(resizedImage);
  }

  function getimageUrl() {
    return !image ? null : URL.createObjectURL(image);
  }

  function saveImage(cropImage: Blob) {
    if (!image) return;

    onSelect({ image, crop: cropImage });
    setImage(null);
    if (uploadInput.current) uploadInput.current.value = "";
  }

  return (
    <div className={controls.item}>
      <h1 className={controls.title}>Image</h1>
      <input className={controls.fileInput}
        id="uploadInput"
        ref={uploadInput}
        type="file"
        accept="image/png, image/jpeg"
        onChange={imageUploadOnDone}
      />

      <CropImage imageToCrop={getimageUrl()} onSave={saveImage} />
    </div>
  );
}
