"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";
import { deleteRecipeAction } from "@/actions/recipes";
import { Button } from "@/components/Button/Button";

type DeleteButtonProps = {
  recipeId: string;
};

export function DeleteButton({ recipeId }: DeleteButtonProps) {
  const [isDeleting, setIsDeleting] = useState(false);

  // Крок 8. Дію викликаємо як звичайну функцію, а виконується вона на сервері.
  // isDeleting назад не вимикаємо: після видалення дія переходить на список.
  const handleClick = async () => {
    setIsDeleting(true);
    await deleteRecipeAction(recipeId);
  };

  return (
    <Button variant="danger" disabled={isDeleting} onClick={handleClick}>
      <Trash2 size={18} />
      {isDeleting ? "Deleting…" : "Delete"}
    </Button>
  );
}
