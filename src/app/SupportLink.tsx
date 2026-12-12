import { FaSmile } from "react-icons/fa";
import styles from "./SupportLink.module.css";

const DONATION_URL =
  "https://www.paypal.com/donate/?business=TBTX6CF5LDFEJ&no_recurring=1&currency_code=USD";

export function SupportLink() {
  return (
    <a className={styles.link} href={DONATION_URL}>
      Support me
      <div className={styles.icon}>
        <FaSmile />
      </div>
    </a>
  );
}
