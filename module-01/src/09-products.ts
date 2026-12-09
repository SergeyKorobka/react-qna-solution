import type { Product } from "./types/product";

type NewProduct = Omit<Product, "id">;
type ProductUpdate = Partial<NewProduct>;
type ProductCard = Pick<Product, "title" | "price">;

function createProduct(data: NewProduct): Product {
  return { id: crypto.randomUUID(), ...data };
}

function updateProduct(product: Product, changes: ProductUpdate): Product {
  return { ...product, ...changes };
}

function toCard(product: Product): ProductCard {
  return { title: product.title, price: product.price };
}

const phone = createProduct({ title: "Phone", price: 15000, inStock: true });
const updatedPhone = updateProduct(phone, { price: 13999 });

console.log(toCard(updatedPhone));
