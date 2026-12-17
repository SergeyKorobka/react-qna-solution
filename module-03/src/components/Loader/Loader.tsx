import styles from "./Loader.module.css";

// Крок 3. Простий компонент без пропсів. Коли його показувати, вирішує батьківський компонент.
export function Loader() {
  return <p className={styles.text}>Loading recipes, please wait...</p>;
}
