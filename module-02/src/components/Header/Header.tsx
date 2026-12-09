import styles from "./Header.module.css";

export function Header() {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>Movie Night Snacks</h1>
      <p className={styles.description}>
        Choose snacks for tonight&apos;s movie
      </p>
    </header>
  );
}
