import { RecipeGrid } from "@/components/RecipeGrid/RecipeGrid";
import { getRecipes } from "@/services/recipes";
import styles from "./page.module.css";

// Крок 4. Серверний компонент може бути асинхронним: дані готові ще до рендеру.
// Порівняйте з модулем 3: тут немає useEffect, useState та isLoading.
export default async function RecipesPage() {
  const { recipes } = await getRecipes();

  return (
    <div className={styles.page}>
      <div className={styles.headingRow}>
        <h1>Recipes</h1>
      </div>
      <RecipeGrid recipes={recipes} />
    </div>
  );
}
