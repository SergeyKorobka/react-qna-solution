"use client";

import { Button } from "@/components/Button/Button";
import { MessagePanel } from "@/components/MessagePanel/MessagePanel";

type RecipesErrorProps = {
  error: unknown;
  retry: () => void;
};

// Крок 6. error.tsx завжди клієнтський: він ловить помилку в браузері й має кнопку.
// Компонент не називаємо Error, щоб не перекрити вбудований клас Error.
export default function RecipesError({ retry }: RecipesErrorProps) {
  return (
    <MessagePanel
      title="Something went wrong"
      text="We could not load the recipes. Try again in a moment."
      role="alert"
    >
      <Button variant="secondary" onClick={retry}>
        Try again
      </Button>
    </MessagePanel>
  );
}
