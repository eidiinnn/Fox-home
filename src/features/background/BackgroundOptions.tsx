import { useRef, useState } from "react";
import type { BackgroundFiles } from "../../settings/types";
import { FileInput } from "../../shared/FileInput";
import { OptionItem } from "../../shared/OptionItem";
import { CropImage } from "./CropImage";
import { resizeImage } from "./resizeImage";

interface BackgroundOptionsProps {
  onSelect: (files: BackgroundFiles) => void;
}

export function BackgroundOptions({ onSelect }: BackgroundOptionsProps) {
  const [selected, setSelected] = useState<{ image: Blob; url: string } | null>(
    null
  );
  const fileInput = useRef<HTMLInputElement>(null);

  async function selectImage(files: File[]) {
    const image = await resizeImage(new Blob(files, { type: "image/png" }));
    setSelected({ image, url: URL.createObjectURL(image) });
  }

  function saveCrop(crop: Blob) {
    if (!selected) return;

    onSelect({ image: selected.image, crop });
    setSelected(null);
    if (fileInput.current) fileInput.current.value = "";
  }

  return (
    <OptionItem title="Image">
      <FileInput
        ref={fileInput}
        accept="image/png, image/jpeg"
        onSelect={selectImage}
      />
      <CropImage imageUrl={selected?.url ?? null} onCrop={saveCrop} />
    </OptionItem>
  );
}
