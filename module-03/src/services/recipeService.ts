import type { Recipe } from "@/types/recipe";

// Крок 2. Адресу API читаємо один раз. Якщо тут undefined, перевірте назву змінної
// (префікс VITE_) і перезапустіть npm run dev: Vite читає .env під час старту.
const apiUrl = import.meta.env.VITE_API_URL;

// Формат відповіді знає лише сервіс: компоненти працюють уже з масивом рецептів.
type RecipesResponse = {
  recipes: Recipe[];
};

export async function fetchRecipes(query: string): Promise<Recipe[]> {
  // URLSearchParams сам кодує пробіли й спецсимволи в запиті.
  const params = new URLSearchParams({ q: query });
  const res = await fetch(`${apiUrl}/recipes/search?${params}`);

  // fetch не кидає помилку для статусів 404 і 500, тому перевіряємо res.ok самі.
  // Запитайте групу: що побачить користувач, якщо прибрати цю перевірку?
  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`);
  }

  const data: RecipesResponse = await res.json();
  return data.recipes;
}

// Крок 7. Найкращі за рейтингом рецепти для першого екрана.
export async function fetchPopularRecipes(): Promise<Recipe[]> {
  const params = new URLSearchParams({
    sortBy: "rating",
    order: "desc",
    limit: "6",
  });
  const res = await fetch(`${apiUrl}/recipes?${params}`);

  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`);
  }

  const data: RecipesResponse = await res.json();
  return data.recipes;
}
