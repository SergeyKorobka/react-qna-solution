function calculatePrice(
  price: number,
  quantity: number,
  discount?: number,
): number {
  const total = price * quantity;

  if (discount) {
    return total - (total * discount) / 100;
  }

  return total;
}

// Значення за замовчуванням робить параметр необовʼязковим без undefined у типі.
function formatPrice(amount: number, currency = "UAH") {
  return `${amount.toFixed(2)} ${currency}`;
}

function printReceipt(title: string, amount: number): void {
  console.log(`${title}: ${formatPrice(amount)}`);
}

printReceipt("Keyboard", calculatePrice(1200, 2));
printReceipt("Mouse", calculatePrice(500, 3, 10));
