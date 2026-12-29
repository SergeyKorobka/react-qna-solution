import { notFound } from "next/navigation";
import { RecipeDetails } from "@/components/RecipeDetails/RecipeDetails";
import { getRecipeById } from "@/services/recipes";

// Крок 5. Назва папки [id] стає назвою параметра. params — це Promise, тому потрібен await.
export default async function RecipePage({
  params,
}: PageProps<"/recipes/[id]">) {
  const { id } = await params;
  const recipe = await getRecipeById(id);

  // Крок 7. notFound() зупиняє рендер, тому нижче TypeScript уже знає, що recipe не null.
  if (!recipe) {
    notFound();
  }

  return <RecipeDetails recipe={recipe} />;
}
