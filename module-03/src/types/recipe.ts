// Крок 2. Описуємо лише ті поля, які показуємо. Сервер повертає більше, але TypeScript
// перевіряє тільки те, що ми використовуємо в коді.
export type Difficulty = "Easy" | "Medium" | "Hard";

export type Recipe = {
  id: number;
  name: string;
  image: string;
  cuisine: string;
  difficulty: Difficulty;
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  servings: number;
  rating: number;
  ingredients: string[];
  instructions: string[];
};
