import type { Recipe, RecipesResponse } from "@/types/recipe";

// Крок 3. Функції сервісу викликають лише серверні компоненти. Змінна API_URL без
// префікса NEXT_PUBLIC_, тому в браузері вона дорівнює undefined.
export async function getRecipes() {
  const res = await fetch(`${process.env.API_URL}/recipes`);

  // fetch не кидає помилку на відповіді 4xx і 5xx, тому перевіряємо res.ok самі.
  if (!res.ok) {
    throw new Error("Failed to load recipes");
  }

  const data: RecipesResponse = await res.json();
  return data;
}

export async function getRecipeById(id: string) {
  const res = await fetch(`${process.env.API_URL}/recipes/${id}`);

  // Крок 7. «Немає такого рецепта» — звичайна ситуація, а не збій: повертаємо null.
  // Перевірка стоїть перед res.ok, інакше 404 покаже error.tsx.
  if (res.status === 404) {
    return null;
  }

  if (!res.ok) {
    throw new Error("Failed to load the recipe");
  }

  const recipe: Recipe = await res.json();
  return recipe;
}
