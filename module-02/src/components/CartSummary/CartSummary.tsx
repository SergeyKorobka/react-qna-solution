import clsx from "clsx";
import styles from "./CartSummary.module.css";

type CartSummaryProps = {
  totalItems: number;
  totalPrice: number;
  discount: number;
  finalPrice: number;
  onClear: () => void;
};

export function CartSummary({
  totalItems,
  totalPrice,
  discount,
  finalPrice,
  onClear,
}: CartSummaryProps) {
  return (
    <div>
      <p className={styles.stat}>
        Items: <strong>{totalItems}</strong>
      </p>
      <p className={styles.stat}>
        Subtotal: <strong>{totalPrice} UAH</strong>
      </p>
      {discount > 0 && (
        <p className={clsx(styles.stat, styles.discount)}>
          Discount 10%: <strong>−{discount} UAH</strong>
        </p>
      )}
      <p className={styles.stat}>
        Total: <strong>{finalPrice} UAH</strong>
      </p>
      <button type="button" className={styles.button} onClick={onClear}>
        Clear cart
      </button>
    </div>
  );
}
