import type { ReactNode } from "react";
import { classNames } from "./classNames";
import styles from "./OptionItem.module.css";

interface OptionItemProps {
  title: string;
  // Puts the title and the control side by side.
  row?: boolean;
  // Smaller title and no space around, for lists of similar options.
  compact?: boolean;
  children: ReactNode;
}

export function OptionItem({ title, row, compact, children }: OptionItemProps) {
  return (
    <div
      className={classNames(
        styles.item,
        row && styles.row,
        compact && styles.compact
      )}
    >
      <h1 className={classNames(styles.title, compact && styles.compactTitle)}>
        {title}
      </h1>
      {children}
    </div>
  );
}
