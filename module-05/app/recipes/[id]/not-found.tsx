import { ButtonLink } from "@/components/Button/ButtonLink";
import { MessagePanel } from "@/components/MessagePanel/MessagePanel";

// Крок 7. Next.js показує цей файл, коли сторінка поруч викликала notFound().
export default function RecipeNotFound() {
  return (
    <MessagePanel
      title="Recipe not found"
      text="It may have been deleted, or the link is wrong."
    >
      <ButtonLink href="/recipes" variant="secondary">
        Back to recipes
      </ButtonLink>
    </MessagePanel>
  );
}
