import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";

import { formatTime } from "./formatTime";
import styles from "./clockComponent.module.css";

const TICK_MS = 1000;

export default function ClockComponent() {
  const twelveHours = useSelector((state) => state.AmPmTimerFormat);
  const timezone = useSelector((state) => state.timezone);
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
