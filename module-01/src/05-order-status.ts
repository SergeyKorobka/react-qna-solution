type OrderStatus = "new" | "shipped" | "delivered";

function getStatusLabel(status: OrderStatus): string {
  if (status === "new") {
    return "Order received";
  }

  if (status === "shipped") {
    return "On the way";
  }

  return "Delivered";
}

let trackingCode: string | number = "UA-1024";
trackingCode = 1024;

// getStatusLabel("canceled"); // Помилка: "canceled" немає в OrderStatus.

console.log(getStatusLabel("shipped"), trackingCode);
