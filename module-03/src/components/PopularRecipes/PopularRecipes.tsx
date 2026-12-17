import { useEffect, useState } from "react";
import { ErrorMessage } from "@/components/ErrorMessage/ErrorMessage";
import { Loader } from "@/components/Loader/Loader";
import { RecipeGrid } from "@/components/RecipeGrid/RecipeGrid";
import { fetchPopularRecipes } from "@/services/recipeService";
import type { Recipe } from "@/types/recipe";
import styles from "./PopularRecipes.module.css";

type PopularRecipesProps = {
  onSelect: (recipe: Recipe) => void;
};

// Крок 7. Компонент сам завантажує свої дані, тому його стани не змішуються зі станами пошуку.
export function PopularRecipes({ onSelect }: PopularRecipesProps) {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  // Запит стартує одразу після монтування, тому початкове значення — true.
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  // Запит потрібен без дії користувача, тому це ефект, а не обробник події.
  // У Network видно два запити: у режимі розробки StrictMode запускає ефект двічі.
  useEffect(() => {
    // Сама функція ефекту не може бути async, тому оголошуємо async-функцію всередині.
    const loadRecipes = async () => {
      try {
        const data = await fetchPopularRecipes();
        setRecipes(data);
      } catch {
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    };

    loadRecipes();
    // Порожній масив: ефект нічого не бере з компонента, запит потрібен один раз.
  }, []);

  return (
    <section>
      <h2 className={styles.heading}>Popular recipes</h2>
      {isLoading && <Loader />}
      {isError && <ErrorMessage />}
      {recipes.length > 0 && (
        <RecipeGrid recipes={recipes} onSelect={onSelect} />
      )}
    </section>
  );
}
