import type { Recipe } from "@/types/recipe";
import styles from "./RecipePreview.module.css";

type RecipePreviewProps = {
  recipe: Recipe;
};

// Крок 8. Показуємо дані з відповіді сервера, а не значення форми:
// так видно, що саме сервер прийняв.
export function RecipePreview({ recipe }: RecipePreviewProps) {
  return (
    <article className={styles.card}>
      <h3 className={styles.name}>{recipe.name}</h3>
      <p className={styles.meta}>
        {recipe.cuisine}, {recipe.difficulty.toLowerCase()}
      </p>
      <p className={styles.meta}>
        {recipe.prepTimeMinutes} min, {recipe.servings} servings
      </p>

      {/* Чекбокси можна не позначати, тоді масив порожній і список не потрібен. */}
      {recipe.mealType.length > 0 && (
        <ul className={styles.tags}>
          {recipe.mealType.map((meal) => (
            <li key={meal} className={styles.tag}>
              {meal}
            </li>
          ))}
        </ul>
      )}

      <h4 className={styles.subtitle}>Ingredients</h4>
      {/* Користувач може ввести два однакові рядки, і key={ingredient} повторився б.
          Тому тут не map, а join: один рядок тексту без key. */}
      <p className={styles.ingredients}>{recipe.ingredients.join(", ")}</p>
    </article>
  );
}
