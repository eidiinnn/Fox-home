import type { Ref } from "react";
import styles from "./FileInput.module.css";

interface FileInputProps {
  accept?: string;
  ref?: Ref<HTMLInputElement>;
  onSelect: (files: File[]) => void;
}

export function FileInput({ accept, ref, onSelect }: FileInputProps) {
  return (
    <input
      ref={ref}
      className={styles.file}
      type="file"
      accept={accept}
      onChange={(event) => onSelect([...(event.target.files ?? [])])}
    />
  );
}
