import { IoIosCloseCircle } from "react-icons/io";
import styles from "./RemoveButton.module.css";

interface RemoveButtonProps {
  label?: string;
  onClick: () => void;
}

export function RemoveButton({ label, onClick }: RemoveButtonProps) {
  return (
    <div className={styles.remove} onClick={onClick}>
      {label}
      <IoIosCloseCircle />
    </div>
  );
}
