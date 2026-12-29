import { RecipeForm } from "@/components/RecipeForm/RecipeForm";
import { getCuisines } from "@/services/cuisines";

// Крок 6. Сторінка async, але Suspense не потрібен: кухні беремо з кешу,
// тому Next.js готує сторінку під час збірки.
export default async function NewRecipePage() {
  const cuisines = await getCuisines();

  return <RecipeForm cuisines={cuisines} />;
}
