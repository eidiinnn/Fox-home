import { memo, useEffect, useState } from "react";
import { usePreference } from "../../settings/hooks";
import { classNames } from "../../shared/classNames";
import styles from "./Clock.module.css";
import { formatTime } from "./formatTime";

const TICK_MS = 1000;

// memo: the panel renders again on each move of a slider.
export const Clock = memo(function Clock() {
  const twelveHours = usePreference("AmPmTimerFormat");
  const timezone = usePreference("timezone");
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), TICK_MS);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className={classNames(styles.clock, twelveHours && styles.twelveHours)}>
      <time>{formatTime(now, { twelveHours, timezone })}</time>
    </div>
  );
});
