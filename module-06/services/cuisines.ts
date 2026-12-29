import { cacheLife } from "next/cache";

export async function getCuisines() {
  // Крок 5. Список кухонь однаковий для всіх і майже не змінюється, тому його кешуємо.
  // Рецепти не кешуємо: після додавання список має одразу показати зміни.
  "use cache";
  cacheLife("hours");

  const res = await fetch(`${process.env.API_URL}/cuisines`);

  if (!res.ok) {
    throw new Error("Failed to load cuisines");
  }

  const cuisines: string[] = await res.json();
  return cuisines;
}
