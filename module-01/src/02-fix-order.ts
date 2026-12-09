type OrderItem = {
  title: string;
  price: number;
  quantity: number;
};

const item: OrderItem = {
  title: "Notebook",
  price: 12,
  quantity: 3,
};

const orderId: number = 105;

function getItemTotal(item: OrderItem): number {
  return item.price * item.quantity;
}

console.log(
  `Order #${orderId}: ${item.quantity} x ${item.title} = ${getItemTotal(item)}`,
);
