// Крок 1. Рецепт, який повертає сервер.
// authorEmail і publishDate необовʼязкові: ми їх надсилаємо, але навчальний сервер
// не знає таких полів і не повертає їх у відповіді.
export type Recipe = {
  id: number;
  name: string;
  cuisine: string;
  difficulty: string;
  mealType: string[];
  prepTimeMinutes: number;
  servings: number;
  ingredients: string[];
  authorEmail?: string;
  publishDate?: string;
};
