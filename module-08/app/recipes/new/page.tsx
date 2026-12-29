import { Suspense } from "react";
import type { Metadata } from "next";
import { MessagePanel } from "@/components/MessagePanel/MessagePanel";
import { RecipeForm } from "@/components/RecipeForm/RecipeForm";
import { getCuisines } from "@/services/cuisines";

export const metadata: Metadata = {
  title: "New recipe",
};

// Крок 4. Кухні тепер залежать від куки, тобто від запиту. Без Suspense падає npm run build.
export default function NewRecipePage() {
  return (
    <Suspense fallback={<MessagePanel text="Loading…" role="status" />}>
      <NewRecipeContent />
    </Suspense>
  );
}

async function NewRecipeContent() {
  const cuisines = await getCuisines();

  return <RecipeForm cuisines={cuisines} />;
}
