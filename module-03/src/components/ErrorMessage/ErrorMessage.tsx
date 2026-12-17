import styles from "./ErrorMessage.module.css";

// Крок 3. Щоб показати цей стан на занятті: DevTools → Network → Offline, потім новий пошук.
export function ErrorMessage() {
  return <p className={styles.text}>There was an error, please try again...</p>;
}
