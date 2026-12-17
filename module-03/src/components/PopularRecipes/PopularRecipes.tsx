import { RecipeGrid } from "@/components/RecipeGrid/RecipeGrid";
import type { Recipe } from "@/types/recipe";
import styles from "./PopularRecipes.module.css";

type PopularRecipesProps = {
  recipes: Recipe[];
  onSelect: (recipe: Recipe) => void;
};

// Крок 7. Компонент лише показує дані. Завантажує їх App, бо там уже є потрібні стани.
export function PopularRecipes({ recipes, onSelect }: PopularRecipesProps) {
  return (
    <section>
      <h2 className={styles.heading}>Popular recipes</h2>
      <RecipeGrid recipes={recipes} onSelect={onSelect} />
    </section>
  );
}
