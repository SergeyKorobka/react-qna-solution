import { useState } from "react";
import { Header } from "@/components/Header/Header";
import { Panel } from "@/components/Panel/Panel";
import { ProductList } from "@/components/ProductList/ProductList";
import { CartSummary } from "@/components/CartSummary/CartSummary";
import { EmptyCart } from "@/components/EmptyCart/EmptyCart";
import type { Cart, Snack, SnackId } from "@/types/snack";
import styles from "./App.module.css";

const snacks: Snack[] = [
  { id: "popcorn", name: "Popcorn", price: 120 },
  { id: "nachos", name: "Nachos", price: 150 },
  { id: "soda", name: "Soda", price: 60 },
];

const emptyCart: Cart = { popcorn: 0, nachos: 0, soda: 0 };

const DISCOUNT_THRESHOLD = 500;

export function App() {
  const [cart, setCart] = useState<Cart>(emptyCart);

  const addItem = (id: SnackId) => {
    setCart({ ...cart, [id]: cart[id] + 1 });
  };

  const removeItem = (id: SnackId) => {
    if (cart[id] === 0) {
      return;
    }
    setCart({ ...cart, [id]: cart[id] - 1 });
  };

  const clearCart = () => {
    setCart(emptyCart);
  };

  const totalItems = cart.popcorn + cart.nachos + cart.soda;
  const totalPrice = snacks.reduce(
    (sum, snack) => sum + snack.price * cart[snack.id],
    0,
  );
  const discount =
    totalPrice >= DISCOUNT_THRESHOLD ? Math.round(totalPrice * 0.1) : 0;
  const finalPrice = totalPrice - discount;

  return (
    <div className={styles.app}>
      <Header />

      <Panel title="Menu">
        <ProductList
          snacks={snacks}
          cart={cart}
          onAdd={addItem}
          onRemove={removeItem}
        />
      </Panel>

      <Panel title="Your order">
        {totalItems > 0 ? (
          <CartSummary
            totalItems={totalItems}
            totalPrice={totalPrice}
            discount={discount}
            finalPrice={finalPrice}
            onClear={clearCart}
          />
        ) : (
          <EmptyCart />
        )}
      </Panel>
    </div>
  );
}
