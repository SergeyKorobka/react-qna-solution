import { useId } from "react";
import { Search } from "lucide-react";
import { toast } from "sonner";
import styles from "./SearchForm.module.css";

type SearchFormProps = {
  onSearch: (query: string) => void;
  isLoading: boolean;
};

export function SearchForm({ onSearch, isLoading }: SearchFormProps) {
  // Крок 1. useId звʼязує label з полем. Вручну id не пишемо: дві форми на сторінці
  // отримали б однаковий id.
  const fieldId = useId();

  // Крок 1. Form Actions: React сам скасовує перезавантаження, збирає FormData
  // і очищує форму після виконання функції.
  const handleFormSubmit = (formData: FormData) => {
    // get повертає FormDataEntryValue | null. Поле текстове, тому уточнюємо тип через as string.
    const query = formData.get("query") as string;

    // trim потрібен, щоб рядок із самих пробілів теж вважався порожнім.
    if (query.trim() === "") {
      toast.error("Please enter a recipe name.");
      return;
    }

    // Форма не знає, що буде з запитом: це вирішує App.
    onSearch(query.trim());
  };

  return (
    <form className={styles.form} action={handleFormSubmit}>
      <label className={styles.label} htmlFor={`${fieldId}-query`}>
        Recipe name
      </label>
      <div className={styles.row}>
        <input
          className={styles.input}
          type="text"
          name="query"
          id={`${fieldId}-query`}
          autoComplete="off"
          placeholder="pasta, salad, chicken..."
        />
        {/* Крок 3. Поки триває запит, кнопка неактивна, тому другий пошук не почнеться. */}
        <button className={styles.button} type="submit" disabled={isLoading}>
          <Search size={18} />
          Search
        </button>
      </div>
    </form>
  );
}
