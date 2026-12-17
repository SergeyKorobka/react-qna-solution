import type { Difficulty } from "@/types/recipe";
import styles from "./DifficultyFilter.module.css";

type DifficultyFilterProps = {
  value: Difficulty | "";
  onChange: (difficulty: Difficulty | "") => void;
};

// Крок 8. Контрольований елемент: що обрано, визначає value зі стану App.
// Порівняйте з формою пошуку: там значення потрібне лише на сабміт, тому стан не потрібен.
export function DifficultyFilter({ value, onChange }: DifficultyFilterProps) {
  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    // value в DOM завжди string. Опції задали ми самі, тому уточнюємо тип через as.
    onChange(event.currentTarget.value as Difficulty | "");
  };

  return (
    <label className={styles.label}>
      Difficulty
      <select className={styles.select} value={value} onChange={handleChange}>
        <option value="">All</option>
        <option value="Easy">Easy</option>
        <option value="Medium">Medium</option>
        {/* У базі немає складних рецептів: на цій опції перевіряємо повідомлення .message. */}
        <option value="Hard">Hard</option>
      </select>
    </label>
  );
}
