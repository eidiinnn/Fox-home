import React from "react";
import styles from "./supportMe.module.css";
import { FaSmile } from "react-icons/fa";

export default function SupportMe() {
  return (
    <a className={styles.link} href="https://www.paypal.com/donate/?business=TBTX6CF5LDFEJ&no_recurring=1&currency_code=USD">
      Support me
      <div className={styles.icon}>
        <FaSmile />
      </div>
    </a>
  );
}
