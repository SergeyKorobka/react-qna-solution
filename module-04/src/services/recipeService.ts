import type { Recipe } from "@/types/recipe";

const apiUrl = import.meta.env.VITE_API_URL;

// Крок 1. Окремого маршруту для списку кухонь у DummyJSON немає. Тому просимо в сервера
// всі рецепти (limit=0), але тільки з полем cuisine (select=cuisine).
type CuisinesResponse = {
  recipes: Pick<Recipe, "id" | "cuisine">[];
};

// Крок 7. Так сервер описує помилку. message може не прийти, тому поле необовʼязкове.
type ErrorResponse = {
  message?: string;
};

export async function fetchCuisines(): Promise<string[]> {
  const res = await fetch(`${apiUrl}/recipes?limit=0&select=cuisine`);

  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`);
  }

  const data: CuisinesResponse = await res.json();
  const cuisines = data.recipes.map((recipe) => recipe.cuisine);

  // Кухні повторюються. Set лишає тільки унікальні, а toSorted впорядковує за абеткою.
  return [...new Set(cuisines)].toSorted();
}

// Крок 5. id дає сервер, тому функція приймає рецепт без id, а повертає вже з ним.
export async function createRecipe(
  recipe: Omit<Recipe, "id">,
): Promise<Recipe> {
  const res = await fetch(`${apiUrl}/recipes/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(recipe),
  }).catch(() => {
    // Крок 7. Сюди потрапляємо, коли запит не дійшов до сервера (немає мережі).
    // Технічний текст «Failed to fetch» замінюємо зрозумілим для користувача.
    throw new Error("No connection to the server. Try again.");
  });

  // Крок 7. Сервер відповів, але статусом помилки: беремо текст із тіла відповіді.
  // Якщо тіло не JSON, другий catch дає порожній обʼєкт, і спрацює запасний текст.
  if (!res.ok) {
    const errorData: ErrorResponse = await res.json().catch(() => ({}));
    throw new Error(
      errorData.message ?? "Could not add the recipe. Try again.",
    );
  }

  const data: Recipe = await res.json();
  return data;
}
