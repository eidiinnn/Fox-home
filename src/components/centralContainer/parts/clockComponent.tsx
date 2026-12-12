import { useEffect, useState } from "react";
import { usePreference } from "../../../settings/hooks";

import { formatTime } from "./formatTime";
import styles from "./clockComponent.module.css";

const TICK_MS = 1000;

export default function ClockComponent() {
  const twelveHours = usePreference("AmPmTimerFormat");
  const timezone = usePreference("timezone");
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), TICK_MS);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className={`${styles.clock} ${twelveHours ? styles.twelveHours : ""}`}>
      <time>{formatTime(now, { twelveHours, timezone })}</time>
    </div>
  );
}
