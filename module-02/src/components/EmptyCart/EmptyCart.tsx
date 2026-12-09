import styles from "./EmptyCart.module.css";

export function EmptyCart() {
  return <p className={styles.message}>Your cart is empty. Add some snacks!</p>;
}
