import type {
  Recipe,
  RecipePayload,
  RecipesQuery,
  RecipesResponse,
} from "@/types/recipe";

type ErrorResponse = {
  message?: string;
};

export async function getRecipes(query: RecipesQuery) {
  // Крок 1. URLSearchParams сам кодує пробіли й спецсимволи.
  const searchParams = new URLSearchParams();

  if (query.search) {
    searchParams.set("search", query.search);
  }

  if (query.cuisine) {
    searchParams.set("cuisine", query.cuisine);
  }

  // Крок 7. Без параметра page сервер повертає першу сторінку.
  if (query.page) {
    searchParams.set("page", query.page);
  }

  const res = await fetch(`${process.env.API_URL}/recipes?${searchParams}`);

  if (!res.ok) {
    throw new Error("Failed to load recipes");
  }

  const data: RecipesResponse = await res.json();
  return data;
}

export async function getRecipeById(id: string) {
  const res = await fetch(`${process.env.API_URL}/recipes/${id}`);

  if (res.status === 404) {
    return null;
  }

  if (!res.ok) {
    throw new Error("Failed to load the recipe");
  }

  const recipe: Recipe = await res.json();
  return recipe;
}

export async function createRecipe(payload: RecipePayload) {
  const res = await fetch(`${process.env.API_URL}/recipes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    // Крок 6. Сервер пояснює причину в полі message. Цей текст побачить користувач.
    const errorData: ErrorResponse = await res.json();
    throw new Error(
      errorData.message ?? "Could not save the recipe. Try again.",
    );
  }
}

export async function deleteRecipe(id: string) {
  const res = await fetch(`${process.env.API_URL}/recipes/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    throw new Error("Failed to delete the recipe");
  }
}
