import { useEffect, useState } from "react";
import { Toaster } from "sonner";
import { useLocalStorage } from "usehooks-ts";
import { RecipeForm } from "@/components/RecipeForm/RecipeForm";
import { RecipePreview } from "@/components/RecipePreview/RecipePreview";
import { fetchCuisines } from "@/services/recipeService";
import type { Recipe } from "@/types/recipe";
import styles from "./App.module.css";

export function App() {
  const [cuisines, setCuisines] = useState<string[]>([]);
  const [isError, setIsError] = useState(false);

  // Крок 8. Працює як useState, але значення переживає перезавантаження сторінки.
  // Тип вказуємо явно: з null TypeScript не дізнається, що там буде рецепт.
  const [lastRecipe, setLastRecipe] = useLocalStorage<Recipe | null>(
    "qna-last-recipe",
    null,
  );

  // Крок 1. Кухні потрібні одразу після монтування, тому це ефект з порожнім масивом.
  // У режимі розробки в Network буде два запити: так працює StrictMode.
  useEffect(() => {
    const loadCuisines = async () => {
      try {
        const data = await fetchCuisines();
        setCuisines(data);
      } catch {
        setIsError(true);
      }
    };

    loadCuisines();
  }, []);

  return (
    <>
      <header className={styles.header}>
        <h1 className={styles.title}>Recipe Book</h1>
        <p className={styles.description}>Share a dish you love to cook</p>
      </header>

      <main className={styles.layout}>
        <section className={styles.panel}>
          <h2 className={styles.heading}>New recipe</h2>
          {isError && (
            <p className={styles.message}>
              Could not load cuisines. Please reload the page.
            </p>
          )}
          <RecipeForm cuisines={cuisines} onCreated={setLastRecipe} />
        </section>

        <aside className={styles.panel}>
          <h2 className={styles.heading}>Last added recipe</h2>
          {lastRecipe !== null ? (
            <RecipePreview recipe={lastRecipe} />
          ) : (
            <p className={styles.empty}>
              Your recipe will appear here after you add it.
            </p>
          )}
        </aside>
      </main>

      <Toaster theme="light" />
    </>
  );
}
