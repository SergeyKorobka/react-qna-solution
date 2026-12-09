import clsx from "clsx";
import type { Cart, Snack, SnackId } from "@/types/snack";
import styles from "./ProductList.module.css";

type ProductListProps = {
  snacks: Snack[];
  cart: Cart;
  onAdd: (id: SnackId) => void;
  onRemove: (id: SnackId) => void;
};

export function ProductList({
  snacks,
  cart,
  onAdd,
  onRemove,
}: ProductListProps) {
  return (
    <ul className={styles.list}>
      {snacks.map((snack) => {
        const quantity = cart[snack.id];

        return (
          <li
            key={snack.id}
            className={clsx(styles.item, quantity > 0 && styles.selected)}
          >
            <div>
              <p className={styles.name}>{snack.name}</p>
              <p className={styles.price}>{snack.price} UAH</p>
            </div>

            <div className={styles.controls}>
              <button
                type="button"
                className={styles.button}
                onClick={() => onRemove(snack.id)}
                disabled={quantity === 0}
              >
                −
              </button>
              <span className={styles.quantity}>{quantity}</span>
              <button
                type="button"
                className={styles.button}
                onClick={() => onAdd(snack.id)}
              >
                +
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
