import styles from "./RangeInput.module.css";

interface RangeInputProps {
  min: number;
  max: number;
  step: number;
  value: number | string;
  onChange: (value: string) => void;
}

export function RangeInput({ onChange, ...range }: RangeInputProps) {
  return (
    <input
      {...range}
      className={styles.range}
      type="range"
      onChange={(event) => onChange(event.target.value)}
    />
  );
}
